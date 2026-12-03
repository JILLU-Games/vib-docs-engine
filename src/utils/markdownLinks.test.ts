import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveSiblingPortalOrigin,
  rewriteMarkdownHref,
} from "./markdownLinks";

const usersSite = {
  portalType: "users",
  navLinks: [
    { label: "Developer Docs", href: "https://developer.vibtools.io" },
    { label: "Vib Tools", href: "https://vib.tools" },
  ],
};

test("rewriteMarkdownHref rewrites standard relative links and collapses directory docs including MANIFEST.md", () => {
  assert.deepEqual(
    rewriteMarkdownHref(
      "getting-started/01-installation.md#step-2",
      "goldmailer-runner/index.md",
      usersSite,
    ),
    {
      url: "/goldmailer-runner/getting-started/installation/#step-2",
      external: false,
    },
  );

  assert.deepEqual(
    rewriteMarkdownHref("MANIFEST.md", "gm2-2-runner/index.md", usersSite),
    {
      url: "/gm2-2-runner/",
      external: false,
    },
  );
});

test("rewriteMarkdownHref routes escaping dual-portal dev links to the Developer Docs portal", () => {
  assert.equal(resolveSiblingPortalOrigin(usersSite), "https://developer.vibtools.io");

  assert.deepEqual(
    rewriteMarkdownHref(
      "../../dev/email-api/quickstart.md",
      "readbox/features/email-api.md",
      usersSite,
      {
        repoUrl: "https://github.com/vibtoolshq/ReadBox.git",
        branch: "main",
        docsPath: "docs/users",
      },
    ),
    {
      url: "https://developer.vibtools.io/readbox/email-api/quickstart/",
      external: true,
    },
  );

  assert.deepEqual(
    rewriteMarkdownHref(
      "../../dev/email-api/index.md#auth",
      "readbox/features/email-api.md",
      usersSite,
    ),
    {
      url: "https://developer.vibtools.io/readbox/email-api/#auth",
      external: true,
    },
  );
});

test("rewriteMarkdownHref falls back to GitHub blob for repo-root files outside docsPath", () => {
  assert.deepEqual(
    rewriteMarkdownHref("../../README.md", "readbox/features/email-api.md", usersSite, {
      repoUrl: "https://github.com/vibtoolshq/ReadBox.git",
      branch: "main",
      docsPath: "docs/users",
    }),
    {
      url: "https://github.com/vibtoolshq/ReadBox/blob/main/docs/README.md",
      external: true,
    },
  );
});

test("rewriteMarkdownHref ignores anchors, external links, and non-markdown files", () => {
  assert.equal(rewriteMarkdownHref("#section", "calgrid/index.md", usersSite), null);
  assert.equal(
    rewriteMarkdownHref("https://vib.tools/", "calgrid/index.md", usersSite),
    null,
  );
  assert.equal(
    rewriteMarkdownHref("./diagram.png", "calgrid/index.md", usersSite),
    null,
  );
});
