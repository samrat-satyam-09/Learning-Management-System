import React, { FC, useState } from "react";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';

type Props = {
  data: any;
  activeVideo?: number;
  setActiveVideo?: any;
  isDemo?: boolean;
};

const CourseContentList: FC<Props> = (props) => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set<string>(),
  );

  const videoSections: string[] = [
    ...new Set<string>(props.data?.map((item: any) => item.videoSection)),
  ];

  let totalCount: number = 0;

  const toggleSection = (section: string) => {
    const newVisibleSections = new Set(visibleSections);
    if (newVisibleSections.has(section)) {
      newVisibleSections.delete(section);
    } else {
      newVisibleSections.add(section);
    }
    setVisibleSections(newVisibleSections);
  };

  return (
    <div className={`mt-[15px] w-full ${!props.isDemo && 'ml-[-30px] min-h-screen sticky top-24 left-0 z-30'}`}>
      {videoSections.map((section: string, sectionIndex: number) => {
        const isSectionVisible = visibleSections.has(section);
        const sectionVideos = props.data.filter((item: any) => item.videoSection === section);
        const sectionVideoCount: number = sectionVideos.length;
        const sectionVideoLength: number = sectionVideos.reduce(
          (totalLength: number, item: any) => totalLength + item.videoLength, 0
        );
        const sectionStartIndex: number = totalCount;
        totalCount += sectionVideoCount;
        const sectionContentHours: number = sectionVideoLength / 60;

        return (
          <div
            className={`${!props.isDemo && "border-b border-[#ffffff8e] pb-2"}`}
            key={section}
          >
            {/* ── Section Header — full row clickable ── */}
            <div
              onClick={() => toggleSection(section)}
              className="w-full flex flex-col cursor-pointer rounded-md px-2 py-2 transition-colors duration-200 hover:bg-blue-500/10 dark:hover:bg-blue-500/15 group select-none"
            >
              <div className="w-full flex justify-between items-center">
                <h2 className="text-[22px] font-Poppins font-medium text-dark dark:text-light group-hover:text-dark/70 dark:group-hover:text-light/70 transition-colors duration-200">
                  {section}
                </h2>
                {/* Arrow with smooth 180deg rotation */}
                <span
                  className="text-black dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-all duration-300"
                  style={{ transform: isSectionVisible ? "rotate(180deg)" : "rotate(0deg)", display: "inline-flex" }}
                >
                  <ArrowDropDownIcon />
                </span>
              </div>
              <h5 className="text-pureGray dark:text-pureGray text-sm">
                {sectionVideoCount} Lessons{" "}
                {sectionVideoLength < 60 ? sectionVideoLength : sectionContentHours.toFixed(2)}{" "}
                {sectionVideoLength > 60 ? "Hours" : "Minutes"}
              </h5>
            </div>

            {/* ── Smooth accordion content ── */}
            <div
              style={{
                display: "grid",
                gridTemplateRows: isSectionVisible ? "1fr" : "0fr",
                transition: "grid-template-rows 0.3s ease",
              }}
            >
              <div className="overflow-hidden">
                <div
                  className={`w-full pt-1 pb-2 ${isSectionVisible && sectionIndex !== videoSections.length - 1 ? "border-b border-[#b6b6b6cb] dark:border-[#ffffff20]" : ""}`}
                >
                  {sectionVideos.map((item: any, index: number) => {
                    const videoIndex: number = sectionStartIndex + index;
                    const contentLength: number = item.videoLength / 60;
                    return (
                      <div
                        key={item._id}
                        onClick={() => !props.isDemo && props?.setActiveVideo(videoIndex)}
                        className={`w-full cursor-pointer p-2 transition-colors duration-200
                          ${videoIndex === props.activeVideo
                            ? ""
                            : "opacity-100 hover:opacity-80 dark:opacity-90 dark:hover:opacity-70"}
                          }`}
                      >
                        <div className="flex items-start">
                          <OndemandVideoIcon
                            className="mr-2 mt-[2px] shrink-0 dark:text-[#10B981] text-[#FC3C44]"
                          />
                          <h1 className="text-[18px] inline-block break-words text-dark dark:text-light">
                            {item.title}
                          </h1>
                        </div>
                        <h5 className="pl-8 text-gray-400 text-sm">
                          {item.videoLength > 60 ? contentLength.toFixed(2) : item.videoLength}{" "}
                          {item.videoLength >= 60 ? "Hours" : "Minutes"}
                        </h5>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CourseContentList;
