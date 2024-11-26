import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/solid";

interface Props {
  verified: boolean;
}

export const FieldVerified = ({ verified }: Props) => {
  return (
    <div className={"absolute animate-fadein -right-10"}>
      {verified && <CheckCircleIcon className="fill-green-400 h-7 w-7" />}
      {!verified && <XCircleIcon className="fill-red-400 h-7 w-7" />}
    </div>
  );
};
