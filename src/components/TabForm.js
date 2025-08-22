import Interests from "./Interests";
import Profile from "./Profile";
import Settings from "./Settings";
import React, { useState } from "react";

const TabForm = () => {
    const [data, setData] = useState({
        name: "Ayush",
        age: 22,
        email: "goel8550@gmail.com",
        interests: ["coding", "music", "traveling"],
        theme: "dark",
    });

    const [activeTab, setActiveTab] = useState(0);
    const [errors, setErrors] = useState({});

    const tabs = [
        {
            name: "Profile",
            component: Profile,
            validate: () => {
                const err = {};
                if(!data.name || data.name.length < 2){
                    err.name = "Name is not valid";
                }
                if(!data.age || data.age < 18){
                    err.age = "Age is not valid";
                }
                if(!data.email || !data.email.includes("@") || data.email.length < 3){
                    err.email = "Email is not valid";
                }
                setErrors(err);
                return err.name || err.age || err.email ? false : true;
            }
        },
        {
            name: "Interests",
            component: Interests,
            validate: () => {
                const err = {};
                if(!data.interests || data.interests.length < 1){
                    err.interests = "Select at least one interests";
                }
                setErrors(err);
                return err.interests ? false : true;
            }
        },
        {
            name: "Settings",
            component: Settings,
            validate: () => {
                return true;
            }
        },
    ];

    const ActiveTabComponent = tabs[activeTab].component;

    const onPrevButtonClick = () => {
        if(tabs[activeTab].validate()) setActiveTab(activeTab - 1);
    };

    const onNextButtonClick = () => {  
        if(tabs[activeTab].validate()) setActiveTab(activeTab + 1);
    };

    const handleSubmit = () => {
        console.log(data)
    }

    return (
        <div>
            <div className="tab-container">
                {tabs.map((t,index) => (
                    <button
                        key={t.name}
                        className={`tab${activeTab === index ? " active" : ""}`}
                        onClick={() => tabs[activeTab].validate() && setActiveTab(index)}
                    >
                        {t.name}
                    </button>
                ))}
            </div>
            <div className="tab-content">
                <ActiveTabComponent data={data} setData={setData} errors={errors}/>
            </div>
            <div>
                {activeTab >= 1 && <button onClick={onPrevButtonClick}>Prev</button>}
                {activeTab < tabs.length - 1 && <button onClick={onNextButtonClick}>Next</button>}
                {activeTab === tabs.length - 1 && <button onClick={handleSubmit}>Submit</button>}
            </div>
        </div>
    );
};

export default TabForm;