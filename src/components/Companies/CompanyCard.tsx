import type { CompanyCardType } from "../../env";


const CompanyCard: React.FC<{} & CompanyCardType> = ({ img, name }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 p-2">
      <img
        src={"/companies/" + img}
        alt={name || "company-logo"}
        className="w-32 h-20 sm:w-36 sm:h-20 object-contain"
      />
      {/* <p className="lg:text-base text-xs text-center text-slate-600">{name}</p> */}
    </div>
  );
};

export default CompanyCard;
