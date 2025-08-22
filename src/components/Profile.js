const Profile = ({ data, setData, errors }) =>{
    const {name,age,email} = data;

    const handleDataChange = (e,item) => {
        setData((prevState) =>({
            ...prevState,
            [item]: e.target.value,
        }));
    };

    return (
        <div className="profile-form">
            <div>
                <label>Name : </label>
                <input type="text" value={name} onChange={(e) => handleDataChange(e,"name")} placeholder='Enter your name' />
                {errors.name && <span style={{color: "red"}}>{errors.name}</span>}
            </div>
            <div>
                <label>Age : </label>
                <input type="number" value={age} onChange={(e) => handleDataChange(e,"age")} placeholder='Enter your Age' />
                {errors.age && <span style={{color: "red"}}>{errors.age}</span>}
            </div>
            <div>
                <label>Email : </label>
                <input type="email" value={email} onChange={(e) => handleDataChange(e,"email")} placeholder='Enter your Email' />
                {errors.email && <span style={{color: "red"}}>{errors.email}</span>}
            </div>
        </div>
    )
}

export default Profile;