import "./Logo.css";
function Logo(props) {
    return (
        <div className="header-logo" onClick={props.onLogoClick}>
            <img src="/logo.svg" alt="logo" className="logo-img" />
        </div>
    );
}

export default Logo;
