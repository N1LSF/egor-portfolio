import React from 'react';
import {
  ABOUT_CONTENT,
  PROFILE,
  type Locale,
} from '../../data/portfolio';

interface Props {
  locale: Locale;
}

export const AboutSection: React.FC<Props> = ({ locale }) => {
  const copy = ABOUT_CONTENT[locale];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-transparent px-4 py-14 sm:px-8 sm:py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left Tall Portrait Block */}
        <div className="relative aspect-[4/5] max-h-[440px] overflow-hidden rounded-[24px] border border-[#f4f1ea]/18 bg-[#0b0c10]/84 backdrop-blur-xl sm:max-h-none sm:rounded-[32px] lg:col-span-4 lg:aspect-auto lg:min-h-full">
          {PROFILE.avatar ? (
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name[locale]}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
          ) : (
            <div className="flex h-full flex-col justify-between p-6 sm:p-8">
              <span className="text-sm text-[#c8c5bd]/65">
                {copy.photoPlaceholder}
              </span>

              <div>
                <div className="font-display text-xl font-semibold tracking-tight text-[#f4f1ea]">
                  {PROFILE.name[locale]}
                </div>
                <div className="mt-1 text-sm text-[#c8c5bd]/75">
                  {PROFILE.roleShort[locale]}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Stacked Column: Top "Обо мне" + Bottom "Навыки" */}
        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-8 lg:gap-6">
          {/* Top-Right Block: Обо мне */}
          <div className="rounded-[24px] border border-[#f4f1ea]/18 bg-[#0b0c10]/84 p-5 backdrop-blur-xl sm:rounded-[32px] sm:p-9">
            <h2
              id="about-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#f4f1ea] sm:text-3xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-3.5 max-w-[68ch] text-[15px] leading-relaxed text-[#dedbd3] sm:mt-4 sm:text-[17px]">
              {copy.bio}
            </p>
          </div>

          {/* Bottom-Right Block: Навыки */}
          <div className="rounded-[24px] border border-[#f4f1ea]/18 bg-[#0b0c10]/84 p-5 backdrop-blur-xl sm:rounded-[32px] sm:p-9">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#f4f1ea] sm:text-3xl">
              {copy.skillsHeading}
            </h3>

            <dl className="mt-4 divide-y divide-[#f4f1ea]/12 sm:mt-5">
              {copy.skillRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1.5 py-3.5 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:gap-8 sm:py-4"
                >
                  <dt className="w-full shrink-0 text-sm font-medium text-[#b8b5ad] sm:w-44">
                    {row.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[#f4f1ea] sm:text-[15.5px]">
                    {row.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
