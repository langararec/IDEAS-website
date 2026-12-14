import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { homeContent } from "../../content/HomeContent";

const FRAMEWORK_IMAGE_WIDTH = 2180;
const FRAMEWORK_IMAGE_HEIGHT = 2176;

const Framework: React.FC = () => {
    const { language } = useLanguage();
    const content = homeContent[language].framework;

    return (
        <section
            className="bg-base-200 px-4 py-16"
            aria-labelledby="home-framework-title"
            key={`home-framework-${language}`}
        >
            <div className="mx-auto max-w-5xl">
                <h2
                    id="home-framework-title"
                    className="text-center font-dm-sans text-3xl font-bold text-primary lg:text-4xl"
                >
                    {content.title}
                </h2>

                <p className="mt-6 text-center font-dm-sans text-base font-bold tracking-wide text-primary lg:text-lg">
                    {content.pillars}{" "}
                    <span className="text-sm font-normal text-muted">{content.citation}</span>
                </p>

                <p className="mt-2 text-center font-dm-sans text-sm font-bold text-secondary lg:text-base">
                    {content.supportingPillars}
                </p>

                <img
                    src="/BDJJ_5As.webp"
                    alt={content.imageAlt}
                    width={FRAMEWORK_IMAGE_WIDTH}
                    height={FRAMEWORK_IMAGE_HEIGHT}
                    loading="lazy"
                    className="mx-auto mt-8 h-auto w-full max-w-2xl"
                />
            </div>
        </section>
    );
}

export default Framework;
