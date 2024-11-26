import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useFormikContext } from "formik";
const key = process.env.NEXT_PUBLIC_HCAPTCHA_KEY;
const FormikCaptchaComponent = ({ name }: { name: string }) => {
  const { setFieldValue } = useFormikContext();
  return (
    <>
      {key && (
        <div
          className={`w-full relative h-20 mt-8 flex items-center justify-center  rounded`}
        >
          <HCaptcha
            onError={(e) => {
              console.log(e);

              setFieldValue(name, true);
            }}
            size="normal"
            sitekey={"6d225519-1852-4041-98b8-fd7751fc124c"}
            onVerify={() => {
              setFieldValue(name, true);
            }}
          />
        </div>
      )}
    </>
  );
};

export default FormikCaptchaComponent;
