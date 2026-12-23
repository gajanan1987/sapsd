import { useParams } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import LectureNavigation from "./LectureNavigation";
import { isAdvancedLecturePath } from "./advancedLectureGroups";
import "../../style/Lect/CommonClass.scss";

// Import all lecture files
const lectureFiles = import.meta.glob("./**/*.jsx");

// Create lazy components only once
const lectureComponents = Object.fromEntries(
  Object.entries(lectureFiles).map(([path, loader]) => [path, lazy(loader)]),
);

// Category and filename mapping
const categoryConfig = {
  demo: ["demo", "demo"],
  enterprise: ["enterprise", "Enterprise"],
  "customer-master": ["customer", "Customer"],
  "material-master": ["material", "Material"],
  "business-process": ["business", "Business"],
  "sales-document": ["salesdoc", "SalesDocument"],
  pricing: ["pricing", "Pricing"],
  freegoods: ["freegoods", "Freegoods"],
  hana: ["hana", "Hana"],
  extra: ["extra", "Extra"],
  extraclass: ["extraclass", "Extraclass"],
};

const ClassPage = () => {
  const { category, lectureNo } = useParams();

  // Scroll to top whenever the lecture changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category, lectureNo]);

  const number = lectureNo?.replace("lect-", "");
  const config = categoryConfig[category];

  if (!config || !number) {
    return <h1>Lecture Not Found</h1>;
  }

  const [folder, prefix] = config;

  // Advanced lectures use sibling topic folders while retaining legacy URLs.
  const fileName = Object.keys(lectureComponents).find(
    (path) => (category === "freegoods" ? isAdvancedLecturePath(path) : path.startsWith(`./${folder}/`)) &&
      path.endsWith(`/${prefix}${number}.jsx`),
  );

  const LectureComponent = lectureComponents[fileName];

  if (!LectureComponent) {
    return <h1>Lecture Not Found</h1>;
  }

  return (
    // <Suspense key={fileName} fallback={<div>Loading lecture...</div>}>
    //   <LectureComponent />
    // </Suspense>

    <>
      {/* <LectureNavigation /> */}

      <Suspense key={fileName} fallback={<div>Loading lecture...</div>}>
        <LectureComponent />
      </Suspense>

      <LectureNavigation />
    </>
  );
};

export default ClassPage;
