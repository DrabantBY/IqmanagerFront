import { CogIcon } from "@heroicons/react/solid";
import { useRouter } from "next/router";
import CategoriesGrid from "../CategoriesGrid/CategoriesGrid";
import SearchBar from "../SearchBar.tsx/SearchBar";
import ErrorContainer from "./ErrorContainer";

const WorkInProgress = () => {
  const router = useRouter();
  return (
    <ErrorContainer title="Мы работаем над этой страницей" icon={<CogIcon />}>
      <button
        className="btn-primary"
        onClick={() => {
          router.push("/");
        }}
      >
        На главную
      </button>
      <div className="mt-16 mb-32 w-full">
        <SearchBar />
        <CategoriesGrid />
      </div>
    </ErrorContainer>
  );
};

export default WorkInProgress;
