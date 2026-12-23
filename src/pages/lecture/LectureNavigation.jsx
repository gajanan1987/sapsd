import { Link, useParams } from "react-router-dom";
import "./LectureNavigation.scss";
import { isAdvancedLecturePath } from "./advancedLectureGroups";

const lectureFiles = import.meta.glob("./**/*.jsx");

const categoryConfig = {
  demo: ["demo", "Demo"],
  enterprise: ["enterprise", "Lecture"],
  "customer-master": ["customer", "Lecture"],
  "material-master": ["material", "Lecture"],
  "business-process": ["business", "Lecture"],
  "sales-document": ["salesdoc", "Lecture"],
  pricing: ["pricing", "Lecture"],
  freegoods: ["freegoods", "Lecture"],
  hana: ["hana", "HANA"],
  extra: ["extra", "Extra"],
  extraclass: ["extraclass", "Extra Class"],
};

const LectureNavigation = () => {
  const { category, lectureNo } = useParams();

  const config = categoryConfig[category];

  if (!config) return null;

  const [folder, label] = config;

  const currentLecture = Number(lectureNo?.replace("lect-", ""));

  const lectureNumbers = [
    ...new Set(
      Object.keys(lectureFiles)
        .filter((file) => category === "freegoods"
          ? isAdvancedLecturePath(file)
          : file.startsWith(`./${folder}/`))
        .map((file) => Number(file.match(/(\d+)\.jsx$/)?.[1]))
        .filter(Number.isInteger),
    ),
  ].sort((a, b) => a - b);

  const currentIndex = lectureNumbers.indexOf(currentLecture);

  if (currentIndex === -1) return null;

  const previousLecture = lectureNumbers[currentIndex - 1];
  const nextLecture = lectureNumbers[currentIndex + 1];

  const baseUrl = `/lectures/${category}`;

  return (
    <nav className="lecture-navigation">
      <Link to="/lectures" className="index-btn">
        ← Lecture Index
      </Link>

      <div className="lecture-navigation-actions">
        {previousLecture !== undefined && (
          <Link to={`${baseUrl}/lect-${previousLecture}`}>
            ← Prev: {label} {previousLecture}
          </Link>
        )}

        {nextLecture !== undefined && (
          <Link to={`${baseUrl}/lect-${nextLecture}`}>
            Next: {label} {nextLecture} →
          </Link>
        )}
      </div>
    </nav>
  );
};

export default LectureNavigation;
