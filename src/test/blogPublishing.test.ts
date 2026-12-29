import { describe, expect, it } from "vitest";
import { getPostByIdOrSlug, getPublishedBlogPosts, getSortedBlogPosts } from "@/data/blogData";

describe("scheduled blog publication dates", () => {
  it("keeps the five November 20 to December 5 articles hidden before publication", () => {
    const beforeSchedule = new Date("2026-11-14T23:59:00Z");
    const scheduledSlugs = [
      "local-seo-multi-location-business-guide",
      "wix-seo-checklist-step-by-step",
      "ai-search-visibility-audit-business-guide",
      "ecommerce-website-launch-checklist",
      "small-business-website-maintenance-checklist",
    ];

    for (const slug of scheduledSlugs) {
      expect(getPostByIdOrSlug(slug, beforeSchedule)).toBeUndefined();
      expect(getSortedBlogPosts(beforeSchedule).some((post) => post.slug === slug)).toBe(false);
    }
  });

  it("publishes the scheduled article on its stated date", () => {
    expect(
      getPostByIdOrSlug("local-seo-multi-location-business-guide", new Date("2026-11-20T00:00:00Z"))?.date,
    ).toBe("Nov 20, 2026");
    expect(
      getPostByIdOrSlug("small-business-website-maintenance-checklist", new Date("2026-12-05T00:00:00Z"))?.date,
    ).toBe("Dec 5, 2026");
  });

  it("contains five published articles dated October 13 through November 14", () => {
    const slugs = [
      "ecommerce-website-development-cost-budget-planner",
      "shopify-seo-checklist-product-collection-pages",
      "small-business-website-seo-30-day-plan",
      "choose-web-design-agency-questions-contract",
      "website-accessibility-checklist-small-business",
    ];
    const published = getPublishedBlogPosts(new Date("2026-11-14T23:59:00Z"));

    expect(slugs.every((slug) => published.some((post) => post.slug === slug))).toBe(true);
  });

  it("publishes the service-business content brief on September 30, 2026", () => {
    expect(
      getPostByIdOrSlug("service-business-website-content-brief-guide", new Date("2026-09-29T23:59:00Z")),
    ).toBeUndefined();
    expect(
      getPostByIdOrSlug("service-business-website-content-brief-guide", new Date("2026-09-30T00:00:00Z"))?.date,
    ).toBe("Sep 30, 2026");
  });

  it("publishes the small-business analytics guide on October 8, 2026", () => {
    expect(
      getPostByIdOrSlug("website-analytics-small-business-metrics", new Date("2026-10-07T23:59:00Z")),
    ).toBeUndefined();
    expect(
      getPostByIdOrSlug("website-analytics-small-business-metrics", new Date("2026-10-08T00:00:00Z"))?.date,
    ).toBe("Oct 8, 2026");
  });

  it("features the sourced AI agent security article starting December 7, 2026", () => {
    const slug = "ai-agent-security-checklist-business-2026";
    const beforePublication = new Date("2026-12-06T23:59:00Z");
    const publicationDate = new Date("2026-12-07T00:00:00Z");

    expect(getPostByIdOrSlug(slug, beforePublication)).toBeUndefined();
    expect(getPostByIdOrSlug(slug, publicationDate)).toMatchObject({
      date: "Dec 7, 2026",
      featured: true,
    });
    expect(
      getPublishedBlogPosts(publicationDate).filter((post) => post.featured).map((post) => post.slug),
    ).toEqual([slug]);
  });

  it("publishes the Wix website cost guide on January 5, 2027", () => {
    const slug = "how-much-does-a-wix-website-cost";
    expect(getPostByIdOrSlug(slug, new Date("2027-01-04T23:59:00Z"))).toBeUndefined();
    expect(getPostByIdOrSlug(slug, new Date("2027-01-05T00:00:00Z"))?.date).toBe("Jan 5, 2027");
  });
});
