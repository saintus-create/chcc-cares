import { useState } from "react";

/**
 * Authentic USWDS Banner component using official usa-banner markup and CSS classes.
 * Assets (flag, dot-gov, https icons) served from /public/ copied from @uswds/uswds/dist/img
 */
export function UswdsBanner() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="usa-banner" aria-label="Official government website">
      <div className="usa-accordion">
        <header className="usa-banner__header">
          <div className="usa-banner__inner">
            <div className="grid-col-auto">
              <img
                className="usa-banner__header-flag"
                src="/us_flag_small.png"
                alt="U.S. flag"
              />
            </div>
            <div
              className="grid-col-fill tablet:grid-col-auto"
              aria-hidden="true"
            >
              <p className="usa-banner__header-text">
                An official website of the United States government
              </p>
              <p className="usa-banner__header-action" aria-hidden="true">
                Here&apos;s how you know
              </p>
            </div>
            <button
              type="button"
              className="usa-accordion__button usa-banner__button"
              aria-expanded={expanded}
              aria-controls="gov-banner-default"
              data-testid="button-banner-expand"
              onClick={() => setExpanded(!expanded)}
            >
              <span className="usa-banner__button-text">
                Here&apos;s how you know
              </span>
            </button>
          </div>
        </header>

        <div
          className="usa-banner__content usa-accordion__content"
          id="gov-banner-default"
          hidden={!expanded}
        >
          <div className="grid-row grid-gap-lg">
            <div className="usa-banner__guidance tablet:grid-col-6">
              <img
                className="usa-banner__icon usa-media-block__img"
                src="/icon-dot-gov.svg"
                role="img"
                alt="Dot gov"
                aria-hidden="true"
              />
              <div className="usa-media-block__body">
                <p>
                  <strong>Official websites use .gov</strong>
                  <br />
                  A <strong>.gov</strong> website belongs to an official
                  government organization in the United States.
                </p>
              </div>
            </div>
            <div className="usa-banner__guidance tablet:grid-col-6">
              <img
                className="usa-banner__icon usa-media-block__img"
                src="/icon-https.svg"
                role="img"
                alt="HTTPS"
                aria-hidden="true"
              />
              <div className="usa-media-block__body">
                <p>
                  <strong>Secure .gov websites use HTTPS</strong>
                  <br />
                  A <strong>lock</strong> (🔒) or <strong>https://</strong>{" "}
                  means you&apos;ve safely connected to the .gov website. Share
                  sensitive information only on official, secure websites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
