import type { ReactNode } from "react";

type PageProps = {
  className?: string;
  children: ReactNode;
};

/** The reading column every page of the guide shares. */
export function Page({ className, children }: PageProps) {
  return <div className={className ? `site-page ${className}` : "site-page"}>{children}</div>;
}

type PageSectionLink = {
  id: string;
  label: string;
};

type PageHeaderProps = {
  title: string;
  description: string;
  /** Sections of this page, listed under the description as in-page links. */
  sections?: readonly PageSectionLink[];
  children?: ReactNode;
};

export function PageHeader({ title, description, sections, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
      {sections && sections.length > 1 ? (
        <nav className="page-index" aria-label="On this page">
          <span>On this page</span>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

type PageSectionProps = {
  id: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

export function PageSection({ id, title, description, children }: PageSectionProps) {
  return (
    <section className="page-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {description ? <p className="page-section__description">{description}</p> : null}
      {children}
    </section>
  );
}
