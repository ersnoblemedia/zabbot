/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useMemo } from "react";
import UserLessonDataComponent from "./UserLessonDataComponent";
import { useUser } from "@/contexts/UserContext";
import { useGetCoursesWithLessons } from "@/services/generalApi/lessons/mutation";
import { EmptyStateCard } from "../general/EmptyState";
import { DashboardMetricCardSkeleton } from "../skeletonLoaders/DashboardSkeletons";
import { usePageLanguage } from "@/contexts/LanguageContext";
import LearningPathMap, { LessonNodeData } from "./LearningPathMap";

const ProgressSection = () => {
  const { userDetails } = useUser();
  const { getPageText } = usePageLanguage("userDashboard");

  const { data: coursesWithLessons, isLoading: lessonsLoading } =
    useGetCoursesWithLessons(userDetails?.languageId);

  const course = coursesWithLessons?.data?.course;
  const courseLessons = coursesWithLessons?.data?.lessons;

  // Transform the API lesson data into the format expected by LearningPathMap
  const formattedLessons: LessonNodeData[] = useMemo(() => {
    if (!courseLessons) return [];
    
    // For MVP, we'll simulate state. 
    // The first item is completed, the second is current, rest are locked.
    // Replace with real logic if userProgress is available per lesson.
    return courseLessons.map((lesson: Record<string, any>, index: number) => {
        let state: "completed" | "current" | "locked" = "locked";
        
        if (index === 0) state = "completed";
        else if (index === 1) state = "current";

        return {
            id: lesson.id,
            courseId: course?.id,
            title: lesson.title,
            phoneticLabel: lesson.phoneticLabel || lesson.headLineTag?.slice(0, 30), // fallback
            description: lesson.headLineTag || "Master this lesson to advance your journey.",
            state,
            xpReward: lesson.xpReward || 50, // Default MVP XP
        };
    });
  }, [courseLessons, course?.id]);

  return (
    <div className="flex flex-col xl:flex-row gap-[20px] w-full z-10">
      <section className="flex-1 w-full">
        <UserLessonDataComponent
          title={getPageText("immersion_tagline")}
          subtitle={"Empowering you to learn, speak, and belong—authentically."}
          maxWidth="100%"
        >
          <div className="w-full flex justify-center">
            {lessonsLoading ? (
               <div className="flex gap-[15px] p-6">
                 {Array.from({ length: 3 }).map((_, index) => (
                   <DashboardMetricCardSkeleton key={index} />
                 ))}
               </div>
            ) : !coursesWithLessons?.data || !formattedLessons?.length ? (
               <div className="p-6">
                 <EmptyStateCard
                   title="No data"
                   subtitle="No courses yet"
                 />
               </div>
            ) : (
                <LearningPathMap lessons={formattedLessons} />
            )}
          </div>
        </UserLessonDataComponent>
      </section>
    </div>
  );
};

export default ProgressSection;
