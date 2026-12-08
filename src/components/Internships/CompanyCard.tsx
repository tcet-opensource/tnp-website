type Props = {
  imgLink: String;
  caption: String;
};

const CompanyCard = ({ imgLink, caption }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <img
        src={"/InternshipHero/" + imgLink}
        alt="company-logo"
        className="w-32 h-20 sm:w-36 sm:h-20 object-contain"
      />
      <p className="lg:text-base text-xs text-center text-slate-600">{caption}</p>
    </div>
  );
};

export default CompanyCard;
