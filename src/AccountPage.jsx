import "./AccountPage.css";
function AccountPage() {
    return (
        <div className="container">
            <h2 className="section-title">Account Settings</h2>

            <div className="profile-row">
                <div className="avatar-wrapper">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="profile" className="avatar" />
                </div>
                <div className="profile-info">
                    <p className="profile-name">Mary Rodriguez</p>
                    <p className="profile-email">mary.rodriguez@gmail.com</p>
                </div>
            </div>
            <div className="divider-line" />
            <p className="body-text">
                Lorem ipsum dolor sit amet consetetur sadipscing elitr sed diam nonumy
                eirmod tempor invidunt ut labore et dolore magna aliquyam erat sed diam.
            </p>
        </div>
    )
}
export default AccountPage