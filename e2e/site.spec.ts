import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const ROUTES = [
  "/",
  "/proyectos/porcitech",
  "/proyectos/doc-scan",
  "/proyectos/portafolio-rag",
  "/en",
  "/en/proyectos/porcitech",
  "/en/proyectos/doc-scan",
  "/en/proyectos/portafolio-rag",
];

/** Registra las violaciones de CSP (también en modo solo reporte) y los errores de página. */
async function watchProblems(page: Page) {
  const problems: string[] = [];
  await page.exposeFunction("reportProblem", (text: string) => problems.push(text));
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      const report = (window as unknown as { reportProblem: (text: string) => void })
        .reportProblem;
      report(`CSP ${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  page.on("pageerror", (error) => problems.push(error.message));
  return problems;
}

/** Recorre la página para que se cargue lo diferido (diagramas, imágenes). */
async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(100);
  }
  await page.waitForLoadState("networkidle");
}

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const route of ROUTES) {
  test(`${route}: responde 200, sin violaciones de CSP ni de accesibilidad`, async ({ page }) => {
    const problems = await watchProblems(page);
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await scrollThrough(page);

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });

  test(`${route}: enlaces y archivos propios existen`, async ({ page, request, baseURL }) => {
    await page.goto(route);
    const urls = await page.evaluate(() =>
      [...document.querySelectorAll("a[href], img[src], source[src], video[poster]")].map(
        (element) =>
          new URL(
            element.getAttribute("href") ??
              element.getAttribute("src") ??
              element.getAttribute("poster")!,
            location.href,
          ).href,
      ),
    );
    const own = [...new Set(urls)].filter((url) => url.startsWith(baseURL!));
    const documents = new Map<string, string>();

    for (const url of own) {
      const { origin, pathname, search, hash } = new URL(url);
      const target = origin + pathname + search;
      if (!documents.has(target)) {
        const response = await request.get(target);
        expect(response.status(), target).toBe(200);
        documents.set(target, await response.text());
      }
      if (hash) {
        expect(documents.get(target), url).toContain(`id="${hash.slice(1)}"`);
      }
    }
  });
}

test("la portada muestra el contacto y el CV", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Contáctame" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Descargar CV" }).first()).toBeVisible();
});

test("el chat responde sin violar la CSP", async ({ page }) => {
  const problems = await watchProblems(page);
  await page.route("**/api/chat", (route) =>
    route.fulfill({ json: { answer: "Respuesta de prueba", sources: [] } }),
  );
  await page.goto("/");
  await page.getByRole("button", { name: /Pregúntale/ }).click();
  await page.getByRole("textbox").fill("¿Qué es PorciTech?");
  await page.getByRole("button", { name: "Enviar pregunta" }).click();
  await expect(page.locator("p", { hasText: "Respuesta de prueba" })).toBeVisible();
  expect(problems).toEqual([]);
});

test("la vista previa de documentos y el video no violan la CSP", async ({ page }) => {
  const problems = await watchProblems(page);

  await page.goto("/proyectos/doc-scan");
  await page.locator('input[type="file"]').setInputFiles("public/porcitech/app-sanidad.webp");
  await page.waitForLoadState("networkidle");

  await page.goto("/proyectos/porcitech");
  await page.locator("video").evaluate((video: HTMLVideoElement) => video.load());
  await page.waitForLoadState("networkidle");

  expect(problems).toEqual([]);
});

test("una ruta inexistente muestra la página 404 en español", async ({ page }) => {
  const response = await page.goto("/no-existe");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Página no encontrada | Santiago Avirama");
  await expect(page.getByRole("heading", { name: "Esta página no existe" })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("si falla la red, el chat lo explica en español", async ({ page }) => {
  await page.route("**/api/chat", (route) => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: /Pregúntale/ }).click();
  await page.getByRole("textbox").fill("¿Qué es PorciTech?");
  await page.getByRole("button", { name: "Enviar pregunta" }).click();
  await expect(page.getByText("No se pudo conectar con el asistente técnico.")).toBeVisible();
});

test("las entradas al hacer scroll terminan mostrando todo el contenido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator('[data-reveal="waiting"]').first()).toBeAttached();
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(50);
  }
  await expect(page.locator('[data-reveal="waiting"]:visible')).toHaveCount(0);
});

test("con movimiento reducido no se oculta ni se anima nada", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  const running = await page.evaluate(() => document.getAnimations().length);
  expect(running).toBe(0);
});

test("con animaciones, el chat y el menú abren, cierran y devuelven el foco", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: /Pregúntale a mi IA/ });
  const panel = page.getByRole("region", { name: "Asistente técnico del portafolio" });
  await trigger.click();
  await expect(panel.locator("input")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await page.getByRole("button", { name: /abrir el menú/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("el selector cambia de idioma sin perder la página", async ({ page }) => {
  await page.goto("/proyectos/porcitech");
  const selector = page.getByRole("group", { name: /Idioma|Language/ });

  await selector.getByRole("link", { name: "en" }).click();
  await expect(page).toHaveURL("/en/proyectos/porcitech");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Source code" })).toBeVisible();

  // Los enlaces internos se quedan en inglés.
  await page.getByRole("contentinfo").getByRole("link", { name: "DocScan case study" }).click();
  await expect(page).toHaveURL("/en/proyectos/doc-scan");

  await selector.getByRole("link", { name: "es" }).click();
  await expect(page).toHaveURL("/proyectos/doc-scan");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("las secciones de la portada se muestran en inglés", async ({ page }) => {
  await page.goto("/en");
  for (const name of [
    "Distributed Engineering for the Agricultural Industry",
    "Featured Projects and Real Cases",
    "How I Work and Academic Background",
    "Tech Stack and Engineering Ecosystem",
    /Looking for a Full Stack Developer/,
  ]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
  }
  await expect(page.getByRole("link", { name: "Contact me" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Download resume" }).first()).toHaveAttribute(
    "href",
    "/cv/santiago-avirama-resume-en.pdf",
  );
});

test("en /en no queda texto en español en la portada ni en el menú", async ({ page }) => {
  // Nombres propios y el enlace al CV en español.
  const allowed = /Popayán|Corporación Universitaria Comfacauca|Descargar CV en español/g;
  const spanish = /[áéíóúñ¿¡]|\b(el|la|los|las|del|para|con|una?)\b/i;
  const leftovers = (selector: string) =>
    page.locator(selector).evaluate((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const texts: string[] = [];
      while (walker.nextNode()) texts.push(walker.currentNode.textContent ?? "");
      return texts;
    });

  await page.goto("/en");
  const main = await leftovers("main");
  await page.getByRole("button", { name: /open the menu/ }).click();
  const menu = await leftovers('[role="dialog"]');

  expect([...main, ...menu].filter((text) => spanish.test(text.replace(allowed, "")))).toEqual([]);
});

for (const slug of ["porcitech", "doc-scan", "portafolio-rag"]) {
  test(`el caso ${slug} en inglés no deja texto en español`, async ({ page }) => {
    await page.goto(`/en/proyectos/${slug}`);
    await scrollThrough(page);
    const texts = await page.locator("main article").evaluate((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const found: string[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        // El código conserva los identificadores reales del proyecto.
        if (!node.parentElement?.closest("code, style, pre")) found.push(node.textContent ?? "");
      }
      return found;
    });
    const spanish = /[áéíóúñ¿¡]|\b(el|los|las|del|para|con|una?)\b/i;
    expect(texts.filter((text) => spanish.test(text))).toEqual([]);
  });
}

test("cada idioma declara su canónica, sus alternativas y sus metadatos", async ({ page, request }) => {
  await page.goto("/en/proyectos/porcitech");
  const href = (selector: string) => page.locator(selector).getAttribute("href");

  expect(await href('link[rel="canonical"]')).toBe("https://santiagoavirama.dev/en/proyectos/porcitech");
  expect(await href('link[hreflang="es"]')).toBe("https://santiagoavirama.dev/proyectos/porcitech");
  expect(await href('link[hreflang="en"]')).toBe("https://santiagoavirama.dev/en/proyectos/porcitech");
  await expect(page).toHaveTitle(/^PorciTech Ecosystem/);

  for (const route of ["/", "/en"]) {
    await page.goto(route);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const { pathname, search } = new URL(image!);
    expect((await request.get(pathname + search, { maxRedirects: 0 })).status(), image!).toBe(200);
  }
  await expect(page).toHaveTitle(/End-to-End Full Stack Developer/);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://santiagoavirama.dev/en/proyectos/porcitech</loc>");
});

test("una ruta inexistente en /en muestra la página 404 en inglés", async ({ page }) => {
  const response = await page.goto("/en/no-existe");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Page not found | Santiago Avirama");
  await expect(page.getByRole("heading", { name: "This page does not exist" })).toBeVisible();
});

test("el chat en /en pide la respuesta en inglés y no muestra español", async ({ page }) => {
  const bodies: unknown[] = [];
  await page.route("**/api/chat", (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ json: { answer: "Test answer", sources: [] } });
  });

  await page.goto("/en");
  await page.getByRole("button", { name: /Ask my AI/ }).click();
  const panel = page.getByRole("region", { name: "Portfolio technical assistant" });
  expect(await panel.innerText()).not.toMatch(/[áéíóúñ¿¡]/i);
  await panel.getByRole("button", { name: "How can I contact Santiago?" }).click();
  await expect(panel.locator("p", { hasText: "Test answer" })).toBeVisible();

  expect(bodies).toEqual([{ question: "How can I contact Santiago?", language: "en" }]);
});

test("el chat en español no envía el idioma", async ({ page }) => {
  const bodies: unknown[] = [];
  await page.route("**/api/chat", (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ json: { answer: "Respuesta de prueba", sources: [] } });
  });

  await page.goto("/");
  await page.getByRole("button", { name: /Pregúntale/ }).click();
  await page.getByRole("button", { name: "¿Cómo puedo contactar a Santiago?" }).click();
  await expect(page.locator("p", { hasText: "Respuesta de prueba" })).toBeVisible();

  expect(bodies).toEqual([{ question: "¿Cómo puedo contactar a Santiago?" }]);
});
