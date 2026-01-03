import logo from "../../src/assets/images/logo/logoi.png";
import { deleteCookie, errorHandler } from "../utils/utils";
import { api } from "../config/axios";
import { useNavigate } from "react-router";
import { LONG_LIVE_TOKEN } from "../constants/constants";
import CustomButton from "./CustomButton";

export const Header = () => {
  const navigate = useNavigate();
  const logoutUser = async () => {
    try {
      const response = await api({
        method: "PUT",
        url: "/logout",
      });
      console.log(response);
      if (response.status === 200) {
        // navigate
        navigate("/login");
        // delete cookie
        deleteCookie(LONG_LIVE_TOKEN);
      }
    } catch (err) {
      errorHandler(err);
    }
  };
  return (
    <div className="row">
      <div className="col-md-12">
        <div className="header-content mt-3">
          <div className="header-left">
            <div className="brand-logo">
              <img src={logo} alt="" width="40" />
            </div>
            <div className={"flex-row items-center"}>
              <h3 className={"mb-0"}>Expense Tracker</h3>
            </div>
          </div>
          <div className={"header-right"}>
            <CustomButton
              label={"Logout"}
              type={"button"}
              variant={"secondary"}
              className={"me-2"}
              onClick={logoutUser}
            />
            <div>
              <div className="d-flex align-items-center justify-content-center">
                <div className={" c-pointer"}>
                  <div className="icon-menu active flex justify-content-center align-items-center">
                    <i className="ri-user-3-line lead"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
