import { test, expect, type Page } from "@playwright/test";

async function visit(page: Page, url = "./#ch=1") {
  await page.goto(url);
  await page.locator(".aria-live").filter({ hasText: /./ }).waitFor({ state: "attached", timeout: 4000 });
  if (await page.locator(".boot").count()) await page.locator(".boot__enter").click();
  await expect(page.locator(".boot")).toHaveCount(0);
}
test("keyboard activation dismisses the opening and moves focus inside", async ({ page }) => {
  await page.goto("./");
  await page.waitForSelector(".aria-live", { state: "attached" });
  if (!await page.locator(".boot").count()) await page.getByRole("button", {name:"Replay opening"}).click();
  await page.locator(".boot__enter").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".boot")).toHaveCount(0, {timeout: 1800});
  await expect(page.locator("main")).toBeFocused();
});

test("a return visit keeps the position and dismiss stays dismissed", async ({page}) => {
  await visit(page);
  await page.evaluate(() => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2));
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
  await expect.poll(() => page.locator(".chprogress__bar").evaluate(
    el => Math.round(parseFloat((el as HTMLElement).style.width))
  )).toBe(50);
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".ms__title")).toHaveText("They Come With Lights");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".resume__pct")).toHaveText(/5[0-2]%/, {timeout: 2000});
  await page.reload();
  await expect(page.locator(".resume__pct")).toHaveText(/5[0-2]%/);
  await page.locator(".resume__btn").click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
  await page.mouse.wheel(0, 125);
  await expect(page.locator(".resume")).toHaveCount(0);
});

test("another tab preserves bookmarks, including removals", async ({page, context}) => {
  await visit(page);
  const other = await context.newPage();
  await visit(other, "./#ch=2");
  await other.getByLabel("Add bookmark").click();
  await page.getByLabel("Mark as read", {exact:true}).click();
  await other.close();
  await page.reload();
  await expect(page.locator(".bookmark-item")).toContainText("They Come With Lights", { timeout: 2500 });
  await page.locator(".bookmark-item").click();
  await page.getByLabel("Remove bookmark").click();
  await page.reload();
  await expect(page.getByLabel("Add bookmark")).toBeVisible();
  await expect(page.locator(".bookmark-item")).toHaveCount(0);
});

test("storage restrictions allow session-only reading", async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", {
    get() { throw new DOMException("Unavailable", "SecurityError"); }
  }));
  await visit(page);
  await expect(page.getByText(/this session only/i)).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".ms__title")).toHaveText("They Come With Lights");
});

test("the highlighted search result follows the pointer", async ({page}) => {
  await visit(page);
  await page.keyboard.press("Control+k");
  await page.locator(".cmdk-input").fill("The First Evolution");
  const first = page.locator(".cmdk-item").first();
  await first.hover();
  await expect(first).toHaveClass(/selected/, {timeout: 1600});
  await page.keyboard.press("Enter");
  await expect(page.locator(".ms__title")).toHaveText("The First Evolution");
});

test("a version 1 library migrates once without losing the original", async ({page}) => {
  const legacy = JSON.stringify({version:1, state:{
    ch: 0, section: "manuscript", chProgressMap: {"0":0.52},
    bookmarks: [0, 9, 200, 0.5], readChapters:[0], fontScale: 1.2,
    settings:{fontFamily:"mono",lineHeight:"loose",readingWidth:"wide"}
  }});
  await page.addInitScript(value => localStorage.setItem("dungeoncore-store",value), legacy);
  await visit(page, "./read/01/");
  await expect(page.locator(".resume__pct")).toHaveText("52%");
  await expect(page.locator(".bookmark-item")).toHaveCount(2);
  await expect(page.getByLabel("Mark as unread")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-font","mono");
  await page.getByLabel("Remove bookmark").click();
  await page.reload();
  await expect(page.locator(".bookmark-item")).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.getItem("dungeoncore-store"))).toBe(legacy);
});

test("legacy links, history and clipboard fallback stay on the same chapter", async ({page}) => {
  await visit(page, "./#ch=63");
  await expect(page).toHaveURL(/\/read\/63\/$/);
  await page.evaluate(() => { location.hash = "ch=4"; });
  await expect(page.locator(".ms__num")).toContainText("04 / 63");
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/\/read\/05\/$/);
  await page.goBack();
  await expect(page.locator(".ms__num")).toContainText("04 / 63");
  await page.evaluate(() => Object.defineProperty(navigator,"clipboard",{value:undefined}));
  await page.getByLabel("Copy link to this chapter").click();
  await expect(page.getByLabel("Chapter link", {exact:true})).toHaveValue(page.url());
  await expect(page.locator(".extra-beat")).toBeHidden();
  await page.emulateMedia({media:"print"});
  await expect(page.locator(".tcard li:visible")).toHaveCount(4);
  await expect(page.locator(".tcard__more")).toBeHidden();
});

test("search opens the selected codex entry and preserves browser Find", async ({page}) => {
  await visit(page);
  await page.keyboard.press("Control+f");
  await expect(page.locator(".focus-exit")).toHaveCount(0);
  await page.keyboard.press("Control+k");
  await page.locator(".cmdk-input").fill("THE SURVIVORS");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tab", {name:"Factions"})).toHaveAttribute("aria-selected","true");
  await expect(page.locator("#faction-0")).toHaveAttribute("aria-expanded","true");
  await expect(page.locator("#faction-0")).toBeFocused();
});

test("mobile drawer and reading settings keep their keyboard focus", async ({page}) => {
  await page.setViewportSize({ width: 375, height:812 });
  await visit(page, "./read/03/");
  await expect(page.locator(".sidebar")).toBeHidden();
  await page.getByLabel("Toggle navigation menu").click();
  await expect(page.locator(".sidebar")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Toggle navigation menu")).toBeFocused();
  const opener = page.getByLabel("Open reading settings");
  await opener.click();
  await page.keyboard.press("Tab");
  await expect(page.locator(".settings-popover :focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await expect(page.locator(".outline-note")).toBeVisible();
});

test("the cover and all seven distinct arc illustrations load", async ({ page }) => {
  await visit(page, "./");
  const images = page.locator(".cover-art, .volume-heading img");
  await expect(images).toHaveCount(8);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
    await img.evaluate((node: HTMLImageElement) => node.decode());
  }
  const sources = await images.evaluateAll(nodes => nodes.map(n => (n as HTMLImageElement).currentSrc));
  expect(new Set(sources).size).toBe(8);
});
