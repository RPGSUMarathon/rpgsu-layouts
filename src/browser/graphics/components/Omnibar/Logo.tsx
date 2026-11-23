import Logo from "../../img/online2027/online2027.png";

export const OmnibarLogo = ({ className }: { className?: string }) => {
  return (
    <div id="omnibar-logo" className={`h-full ${className}`}>
      <img src={Logo} className="h-full mr-5" />
    </div>
  );
};
