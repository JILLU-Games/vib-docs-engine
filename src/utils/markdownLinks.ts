import path from "node:path";

export interface MarkdownLinkSiteContext {
  portalType?: string;
  navLinks?: Array<{ label?: string; href?: string }>;
}

export interface MarkdownLinkProductContext {
  repoUrl?: string;
  branch?: string;
  docsPath?: string;
}

export interface RewrittenMarkdownLink {
  url: string;
  external: boolean;
}

export function cleanMarkdownRouteSegment(segment: string): string {
  const withoutExt = segment.replace(/\.mdx?$/i, "");
  const stripped = withoutExt.replace(/^\d+[-_]/, "");
  return (stripped || withoutExt).toLowerCase();
}

export function resolveSiblingPortalOrigin(
  site?: MarkdownLinkSiteContext,
): string | undefined {
  const portalType = String(site?.portalType ?? "users").toLowerCase();
  const navLinks = Array.isArray(site?.navLinks) ? site.navLinks : [];

  for (const link of navLinks) {
    const label = String(link?.label ?? "").toLowerCase();
    const href = String(link?.href ?? "").trim();
    if (!/^https?:\/\//i.test(href)) continue;

    const isDeveloperLink =
      label.includes("developer") || href.includes("developer.");
    const isUsersLink =
      label.includes("user") || href.includes("docs.vib.tools");

    if (portalType === "users" && isDeveloperLink) {
      return href.replace(/\/+$/, "");
    }
    if (portalType === "developer" && isUsersLink) {
      return href.replace(/\/+$/, "");
    }
  }

  return undefined;
}

function buildBlobUrl(
  repoUrl: string | undefined,
  branch: string | undefined,
  repoRelativePath: string,
  suffix: string,
): string | undefined {
  const rawRepo = String(repoUrl ?? "").trim();
  if (!/^https?:\/\//i.test(rawRepo)) return undefined;
  const cleanRepo = rawRepo.replace(/\/+$/, "").replace(/\.git$/i, "");
  const safeBranch = encodeURIComponent(String(branch || "main").trim() || "main");
  const cleanFilePath = repoRelativePath
    .replace(/^\/+/, "")
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `${cleanRepo}/blob/${safeBranch}/${cleanFilePath}${suffix}`;
}

export function rewriteMarkdownHref(
  rawHref: string,
  docRelativePath: string,
  site?: MarkdownLinkSiteContext,
  product?: MarkdownLinkProductContext,
): RewrittenMarkdownLink | null {
  const rawUrl = String(rawHref ?? "").trim();
  if (
    !rawUrl ||
    rawUrl.startsWith("#") ||
    /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(rawUrl)
  ) {
    return null;
  }

  const match = rawUrl.match(/^([^?#]*)(.*)$/);
  const pathPart = match?.[1] ?? "";
  const suffix = match?.[2] ?? "";
  if (!/\.mdx?$/i.test(pathPart)) {
    return null;
  }

  const normalizedDocRel = String(docRelativePath ?? "")
    .replace(/\\/g, "/")
    .replace(/^\/+/, "");

  if (!normalizedDocRel) {
    const normalized = path.posix.normalize(pathPart);
    const segments = normalized
      .split("/")
      .filter((seg) => seg && seg !== ".");
    const lastSegment = segments[segments.length - 1] ?? "";
    const isDirectoryDoc = /^(?:index|readme|manifest)\.mdx?$/i.test(
      lastSegment,
    );
    const routeSegments = (
      isDirectoryDoc ? segments.slice(0, -1) : segments
    )
      .map((seg) => (seg === ".." ? ".." : cleanMarkdownRouteSegment(seg)))
      .filter(Boolean);
    return {
      url:
        routeSegments.length > 0
          ? `./${routeSegments.join("/")}/${suffix}`
          : `./${suffix}`,
      external: false,
    };
  }

  const docSegments = normalizedDocRel.split("/").filter(Boolean);
  const currentProductSlug = docSegments[0] ?? "";
  const innerDir = path.posix.dirname(docSegments.slice(1).join("/"));

  if (pathPart.startsWith("/")) {
    const resolvedAbsolute = path.posix.normalize(pathPart.replace(/^\/+/, ""));
    if (!resolvedAbsolute.startsWith("..")) {
      const segments = resolvedAbsolute.split("/").filter(Boolean);
      if (segments.length > 0) {
        const productSlug = segments[0];
        const innerSegments = segments.slice(1);
        const lastSegment = innerSegments[innerSegments.length - 1] ?? "";
        const isDirectoryDoc = /^(?:index|readme|manifest)\.mdx?$/i.test(
          lastSegment,
        );
        const routeSegments = (
          isDirectoryDoc ? innerSegments.slice(0, -1) : innerSegments
        )
          .map(cleanMarkdownRouteSegment)
          .filter(Boolean);
        return {
          url: `/${[productSlug, ...routeSegments].join("/")}/${suffix}`,
          external: false,
        };
      }
    }
    return null;
  }

  const joinedFromProductRoot = path.posix.normalize(
    path.posix.join(innerDir === "." ? "" : innerDir, pathPart),
  );

  if (
    joinedFromProductRoot !== ".." &&
    !joinedFromProductRoot.startsWith("../")
  ) {
    const innerSegments = joinedFromProductRoot.split("/").filter(Boolean);
    const lastSegment = innerSegments[innerSegments.length - 1] ?? "";
    const isDirectoryDoc = /^(?:index|readme|manifest)\.mdx?$/i.test(
      lastSegment,
    );
    const routeSegments = (
      isDirectoryDoc ? innerSegments.slice(0, -1) : innerSegments
    )
      .map(cleanMarkdownRouteSegment)
      .filter(Boolean);

    return {
      url: `/${[currentProductSlug, ...routeSegments].join("/")}/${suffix}`,
      external: false,
    };
  }

  // Link escaped the synced product docsPath root (e.g. ReadBox docs/users -> ../../dev/...).
  const portalType = String(site?.portalType ?? "users").toLowerCase();
  const siblingOrigin = resolveSiblingPortalOrigin(site);
  const escapedParts = joinedFromProductRoot.split("/").filter(Boolean);
  let leadingUpCount = 0;
  while (escapedParts[leadingUpCount] === "..") {
    leadingUpCount += 1;
  }
  const restSegments = escapedParts.slice(leadingUpCount);

  if (siblingOrigin && leadingUpCount === 1 && restSegments.length > 1) {
    const targetFolder = restSegments[0].toLowerCase();
    const isCrossTarget =
      (portalType === "users" &&
        (targetFolder === "dev" || targetFolder === "developer")) ||
      (portalType === "developer" &&
        (targetFolder === "users" || targetFolder === "user"));

    if (isCrossTarget) {
      const innerSegments = restSegments.slice(1);
      const lastSegment = innerSegments[innerSegments.length - 1] ?? "";
      const isDirectoryDoc = /^(?:index|readme|manifest)\.mdx?$/i.test(
        lastSegment,
      );
      const routeSegments = (
        isDirectoryDoc ? innerSegments.slice(0, -1) : innerSegments
      )
        .map(cleanMarkdownRouteSegment)
        .filter(Boolean);
      return {
        url: `${siblingOrigin}/${[currentProductSlug, ...routeSegments].join("/")}/${suffix}`,
        external: true,
      };
    }
  }

  const docsBasePath = String(product?.docsPath ?? "docs").replace(
    /^\/+|\/+$/g,
    "",
  );
  const repoRelativeTarget = path.posix.normalize(
    path.posix.join(docsBasePath, joinedFromProductRoot),
  );
  if (
    repoRelativeTarget !== ".." &&
    !repoRelativeTarget.startsWith("../")
  ) {
    const blobUrl = buildBlobUrl(
      product?.repoUrl,
      product?.branch,
      repoRelativeTarget,
      suffix,
    );
    if (blobUrl) {
      return { url: blobUrl, external: true };
    }
  }

  return null;
}
