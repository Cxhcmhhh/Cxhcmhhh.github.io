import { profile, type Publication } from "./profile";
import { HeaderNavigation } from "./header-navigation";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#publications", label: "Publications" },
  { href: "#service", label: "Service" },
] satisfies { href: `#${string}`; label: string }[];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function resolveHref(href: string) {
  if (/^(?:[a-z]+:|#)/i.test(href)) {
    return href;
  }

  return `${basePath}${href.startsWith("/") ? href : `/${href}`}`;
}

function renderAuthors(authors: string) {
  return authors.split(/(Xinhao Cai)/g).map((part, index) =>
    part === "Xinhao Cai" ? (
      <strong key={index}>{part}</strong>
    ) : (
      part
    )
  );
}

const publicationGroups = profile.publications.reduce<
  { year: string; items: Publication[] }[]
>((groups, publication) => {
  const currentGroup = groups.at(-1);

  if (currentGroup?.year === publication.year) {
    currentGroup.items.push(publication);
  } else {
    groups.push({ year: publication.year, items: [publication] });
  }

  return groups;
}, []);

function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="empty-state">{children}</p>;
}

export default function Home() {
  const hasLinks = profile.links.length > 0;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <HeaderNavigation name={profile.nameEn} items={navItems} />
        </div>
      </header>

      <main className="container" id="main">
        {profile.isDraft && (
          <p className="draft-note">
            Draft content: update your name, biography, and academic record in
            <code>app/profile.ts</code>.
          </p>
        )}

        <section className="profile-intro" id="about">
          <figure className="profile-photo-frame">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="profile-photo"
                src={resolveHref(profile.photo)}
                alt={`Portrait of ${profile.nameEn}`}
              />
            ) : (
              <div className="photo-placeholder" aria-label="Portrait placeholder">
                <span>PHOTO</span>
                <small>public/profile.jpg</small>
              </div>
            )}
          </figure>
          <div>
            <h1>{profile.nameEn}</h1>
            <p className="role">{profile.roleEn}</p>
            <p className="affiliation">
              <a
                href={profile.institutionUrl}
                target="_blank"
                rel="noreferrer"
              >
                {profile.affiliationEn}
              </a>
            </p>
            <p className="role">{profile.email}</p>

            {hasLinks && (
              <div className="profile-links" aria-label="Profile links">
                {profile.links.map((link) => (
                  <a
                    href={resolveHref(link.href)}
                    key={link.label}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="about-text" aria-labelledby="about-heading">
          <h2 id="about-heading">About Me</h2>
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <ul className="education-list">
            {profile.education.map((item) => (
              <li key={`${item.school}-${item.period}`}>
                <div className="education-main">
                  <h3>{item.school}</h3>
                  <p>
                    {item.degree}
                    {item.institute && <>, {item.institute}</>}
                  </p>
                  {item.detail && <p className="detail">{item.detail}</p>}
                </div>
                <span className="period">{item.period}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="publications" aria-labelledby="publications-heading">
          <h2 id="publications-heading">Publications</h2>
          {publicationGroups.length > 0 ? (
            <div className="publication-groups">
              {publicationGroups.map((group) => (
                <div className="publication-year" key={group.year}>
                  <h3>{group.year}</h3>
                  <ol>
                    {group.items.map((publication) => (
                      <li key={publication.title}>
                        <p className="publication-title">{publication.title}</p>
                        <p className="publication-authors">
                          {renderAuthors(publication.authors)}
                        </p>
                        <p className="publication-venue">
                          <em>{publication.venue}</em>
                          {publication.note && <span> · {publication.note}</span>}
                        </p>
                        {publication.links &&
                          publication.links.length > 0 && (
                            <div className="publication-links">
                              {publication.links.map((link) => (
                                <a
                                  href={resolveHref(link.href)}
                                  key={link.label}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  [{link.label}]
                                </a>
                              ))}
                            </div>
                          )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState>
              Publications will appear here, grouped by year with links to the
              paper, code, project page, or slides.
            </EmptyState>
          )}
        </section>

        <section id="service" aria-labelledby="service-heading">
          <h2 id="service-heading">Teaching and Academic Service</h2>
          {profile.services.length > 0 ? (
            <div className="service-groups">
              {profile.services.map((group) => (
                <div key={group.category}>
                  <h3>
                    {group.categoryEn}
                  </h3>
                  <ul>
                    {group.entries.map((entry) => (
                      <li
                        key={`${entry.role}-${entry.course}-${entry.organization}-${entry.years}`}
                      >
                        <span>
                          <strong>{entry.role}</strong>
                          {entry.course && (
                            <>
                              {" "}
                              <em>{entry.course}</em>
                            </>
                          )}
                          {entry.organization && <>, {entry.organization}</>}
                        </span>
                        <span className="period">{entry.years}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState>
              Academic service will appear here, including reviewing,
              organizing, teaching, mentoring, or community contributions.
            </EmptyState>
          )}
        </section>

        <section className="footer-links-section" aria-labelledby="links-heading">
          <h2 id="links-heading">Links</h2>
          <ul className="footer-links-list">
            {profile.footerLinks.map((link) => (
              <li key={link.label}>
                {link.href ? (
                  <a
                    href={resolveHref(link.href)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <span className="link-placeholder" title="Add the URL in app/profile.ts">
                    {link.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.nameEn}</span>
          <span>Last updated: {profile.lastUpdated}</span>
        </div>
      </footer>
    </>
  );
}
