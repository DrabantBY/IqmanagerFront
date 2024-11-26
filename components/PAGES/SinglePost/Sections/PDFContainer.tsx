import { useTranslation } from "next-i18next";
import { PDFType } from "../../../../store/Posts/postByIdSlice";

interface Props {
  pdfSet: PDFType[];
}

const PDFContainer = ({ pdfSet }: Props) => {
  const { t } = useTranslation("singlepost");
  return (
    <>
      <h3 className="subheader font-medium">{t("documents-pdf")} (PDF)</h3>
      <div className="w-full h-auto  flex ">
        {pdfSet.map((item, index) => (
          <a
            className=" "
            target={"_blank"}
            rel="noreferrer"
            href={item.path}
            key={`pdf-item-${item.id}`}
          >
            <div className="relative h-auto w-fit mr-4 text-blue-500 hover:text-blue-700 border-b border-transparent hover:border-blue-700">
              {item.name.length > 0 ? item.name : `Document ${index + 1}`}
            </div>
          </a>
        ))}
      </div>
    </>
  );
};
export default PDFContainer;
