import { Icon } from "../ui/icon";

const Footer = () => {
  return (
    <footer className="">
      <div className="flex justify-between sm:flex-row  items-center p-2 sm:p-4 bg-white ">
        <div className="flex gap-4 text-[#787575] text-xs sm:text-sm ">
          <div className="hover:text-ac-green-2 p-2">
            <a href="#">Features Requests</a>
          </div>
          <div className="hover:text-ac-green-2 p-2">
            <a href="#">Contact Us</a>
          </div>
        </div>
        <div className="flex gap-4 ">
          <a href="#" className="p-1 sm:p-2 hover:shadow-md">
            <Icon variant="telegram" size="sm" alt="telegram" />
          </a>
          <a href="#" className="p-1 sm:p-2 hover:shadow-md">
            <Icon variant="x" size="sm" alt="x" />
          </a>
          <a href="#" className="p-1 sm:p-2 hover:shadow-md">
            <Icon variant="listNFT" size="sm" alt="listNFT" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
