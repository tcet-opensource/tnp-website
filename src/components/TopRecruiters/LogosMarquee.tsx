import Marquee from "react-fast-marquee";

const LogosMarquee: React.FC<{
  data: { imgUrl: string; name: string }[];
  oppDirection?: boolean | false;
}> = ({ data, oppDirection }) => {
  return (
    <Marquee  direction={oppDirection ? "right" : "left"} speed={30}>
      {data.map((d) => (
        <img
          key={d.name}
          className="w-32 h-20 object-contain mx-4"
          src={d.imgUrl}
          alt={d.name}
        />
      ))}
    </Marquee>
  );
};
export default LogosMarquee;
