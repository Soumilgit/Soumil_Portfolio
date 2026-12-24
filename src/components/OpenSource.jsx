import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Code2,
  ExternalLink,
  GitPullRequest,
  Star,
} from "lucide-react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { openSourceContributions } from "../constants";
import { simpleFadeIn } from "../utils/motion";
import { useTheme } from "../context/ThemeContext";

const numberFormatter = new Intl.NumberFormat("en-US");
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const formatDate = (date) => dateFormatter.format(new Date(date));

const renderDescription = (contribution) => {
  const linkedText = contribution.linkedText;

  if (!linkedText || !contribution.description.includes(linkedText.text)) {
    return contribution.description;
  }

  const [before, after] = contribution.description.split(linkedText.text);

  return (
    <>
      {before}
      <a
        href={linkedText.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#37b54a] underline decoration-[#37b54a] underline-offset-4 transition-colors hover:text-[#37d67a] hover:decoration-[#37d67a]"
      >
        {linkedText.text}
      </a>
      {after}
    </>
  );
};

const OpenSourceCard = ({ contribution, index }) => {
  const { isLightMode } = useTheme();
  const cardRef = useRef(null);
  const [shouldLoadStats, setShouldLoadStats] = useState(false);
  const [stats, setStats] = useState(contribution.fallback);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadStats(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadStats) return;

    let isMounted = true;

    const loadGitHubStats = async () => {
      try {
        const requests = [
          fetch(contribution.repoApiUrl),
          fetch(contribution.pullApiUrl),
        ];

        if (contribution.languagesApiUrl) {
          requests.push(fetch(contribution.languagesApiUrl));
        }

        const [repoResponse, pullResponse, languagesResponse] = await Promise.all(requests);

        if (!repoResponse.ok || !pullResponse.ok) return;

        const dataRequests = [
          repoResponse.json(),
          pullResponse.json(),
        ];

        if (languagesResponse?.ok) {
          dataRequests.push(languagesResponse.json());
        }

        const [repoData, pullData, languagesData = {}] = await Promise.all(dataRequests);
        const topLanguage = Object.entries(languagesData).sort((a, b) => b[1] - a[1])[0]?.[0];

        if (!isMounted) return;

        setStats({
          stars: repoData.stargazers_count ?? contribution.fallback.stars,
          additions: pullData.additions ?? contribution.fallback.additions,
          deletions: pullData.deletions ?? contribution.fallback.deletions,
          changedFiles: pullData.changed_files ?? contribution.fallback.changedFiles,
          language: repoData.language ?? topLanguage ?? contribution.fallback.language,
          status: pullData.merged_at ? "Merged" : pullData.state,
          createdAt: pullData.created_at ?? contribution.fallback.createdAt,
          mergedAt: pullData.merged_at ?? contribution.fallback.mergedAt,
        });
      } catch {
        setStats(contribution.fallback);
      }
    };

    loadGitHubStats();

    return () => {
      isMounted = false;
    };
  }, [contribution, shouldLoadStats]);

  const mergedStatus = String(stats.status || "").toLowerCase() === "merged";

  return (
    <motion.div
      ref={cardRef}
      variants={simpleFadeIn(index * 0.05, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.01 }}
      className="relative bg-black p-[2px] rounded-lg transition-transform border border-white/30 hover:border-[#37b54a]"
      whileHover={{ scaleY: 1.03 }}
    >
      <div className="relative bg-black p-5 rounded-lg w-full overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[190px_1fr] gap-6">
          <div className={`relative w-full max-w-[190px] aspect-square justify-self-start rounded-lg overflow-hidden border border-white/20 ${
            isLightMode ? "bg-transparent" : "bg-black/40"
          }`}>
            <img
              src={contribution.image}
              alt={`${contribution.repo} logo`}
              width="380"
              height="380"
              className="w-full h-full object-contain p-4"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="w-full">
            <div className="flex flex-col items-start sm:flex-row sm:items-center gap-2 sm:gap-3 text-secondary text-[18px] font-semibold">
              <a
                href={contribution.pullRequestLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#37b54a] text-[#37b54a] text-[16px] font-bold transition-all duration-300 cursor-pointer ${
                  isLightMode 
                    ? "bg-white hover:bg-[#37b54a] hover:text-white" 
                    : "bg-black hover:bg-[#37b54a] hover:text-black"
                }`}
              >
                <span>{contribution.repo}</span>
                <ExternalLink size={16} />
              </a>
              <span className="flex items-center gap-1">
                <Star size={18} aria-hidden="true" />
                {numberFormatter.format(stats.stars)}
              </span>
            </div>

            <h3 className="mt-4 text-[#37b54a] font-bold text-[24px] leading-tight">
              {contribution.title}
            </h3>

            <p className="mt-3 text-secondary text-[19px] leading-[30px]">
              {renderDescription(contribution)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-[17px] font-semibold">
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#6f42c1]/20 px-3 py-2 text-[#c9a7ff] border border-[#6f42c1]/50">
                <GitPullRequest size={18} aria-hidden="true" />
                {mergedStatus ? "Merged" : stats.status}
              </span>
              <span className="inline-flex items-center gap-2 text-secondary">
                <span className="h-3 w-3 rounded-full bg-[#3178c6]" />
                {stats.language}
              </span>
              <span className="text-[#37d67a]">+{numberFormatter.format(stats.additions)}</span>
              <span className="text-[#ff6b6b]">-{numberFormatter.format(stats.deletions)}</span>
              <span className="inline-flex items-center gap-2 text-secondary">
                <Code2 size={18} aria-hidden="true" />
                {stats.changedFiles} files
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-secondary text-[16px]">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={17} aria-hidden="true" />
                Created {formatDate(stats.createdAt)}
              </span>
              {stats.mergedAt && <span>- Merged {formatDate(stats.mergedAt)}</span>}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const OpenSource = () => {
  return (
    <>
      <motion.div
        variants={simpleFadeIn(0.05, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.01 }}
        className="mx-auto w-fit px-6 py-4 mt-10 bg-black/80 rounded-xl backdrop-blur-md"
      >
        <h2 className={`${styles.sectionHeadText} text-center text-white`}>
          Open Source
        </h2>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 gap-8">
        {openSourceContributions.map((contribution, index) => (
          <OpenSourceCard
            key={contribution.pullRequestLink}
            contribution={contribution}
            index={index}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(OpenSource, "opensource");
