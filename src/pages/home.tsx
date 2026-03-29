import { Button, Card, Input, Radio, Select, Form } from "antd";
// import type { RuleObject } from "antd/es/form";
import { useState } from "react";
// import { useState, useEffect } from "react";

// const Home = () => {
//     const [name, setName] = useState<string>("")
//     const [email, setEmail] = useState<string>("")
//     const [password, setPassword] = useState<string>("")
//     const [gender, setGender] = useState<string>("")
//     const [course, setCourse] = useState<string>("")
//     const [state, setState] = useState<string>("")
//     const [user, setUser] = useState<any>({})
    
    // const handleSubmit = () => {
    //     const data = {
    //         name,
    //         email,
    //         password,
    //         gender,
    //         course,
    //         state
    //     };
    //     setUser(data);
    //     console.log(data);
    // };
    
// useEffect(() => {
//     console.log("My useEffect");
//     if (user) {
//       console.log("User has data — useEffect triggered!");
//       console.log("Name:", user.name);
//       console.log("Email:", user.email);
//       console.log("Gender:", user.gender);
//       console.log("Course:", user.course);
//       console.log("State:", user.state);
//     }
//   }, [user]);
    

//This is for only antd form design

const Home = () => {
    const [message, setMessage] = useState<string>("")
    const onFinish = (values: any) => {
        console.log("Success:", values);
        setMessage("Form Submited 😊")
    }

    
    // function validateEmail(_rule: RuleObject, _value: any, _callback: (error?: string | undefined) => void): void | Promise<any> {
    //     throw new Error("Function not implemented.");
    // }

    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center">
            <Card className="w-[400px] shadow-xl rounded-2xl p-4">
                <h1 className="text-2xl font-bold text-center mb-4 text-gray-700">
                    Registration Form
                </h1>
                <div>
                    <Form
                    layout="vertical"
                    onFinish={onFinish}
                    className="space-y-2"
                    >
                        <Form.Item
                        label="Name"
                        name="name"
                        rules={[{required:true,message:"Please enter your name"}]}
                        >
                            <Input/>
                        </Form.Item>
                        <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            {required:true,message:"Please enter your email"},
                            {type:"email",message:"Please enter a valid email"},
                            {pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:"Please enter a valid email"},
                            {validator: (_,value) =>{
                                if(!value || value.endsWith("@gmail.com")){
                                    return Promise.resolve();
                                }
                                return Promise.reject("Email must end with @gmail.com");

                            }
                        }
                        ]}
                        
                        >
                            <Input/>
                        </Form.Item>
                        <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            {required:true,message:"Please enter your password"},
                            {min:6,message:"Password must be at least 6 characters long"},
                            {max:12,message:"Password must be at most 12 characters long"},
                            {pattern:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,message:"Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character"}
                        ]}
                        >
                            <Input.Password/>
                        </Form.Item>
                        <Form.Item
                        label="Gender"
                        name="gender"
                        rules={[{required:true,message:"Please enter your gender"}]}
                        >
                            <Radio.Group>
                                <Radio value="male">Male</Radio>
                                <Radio value="female">Female</Radio>
                            </Radio.Group>
                        </Form.Item>
                        <Form.Item
                        label="Course"
                        name="course"
                        rules={[{required:true,message:"Please enter your course"}]}
                        >
                            <Select
                                placeholder="Select Course"
                                options={[
                                    { value: "BCA", label: "BCA" },
                                    { value: "BBA", label: "BBA" },
                                    { value: "B.Tech", label: "B.Tech" }
                                ]}
                            />
                        </Form.Item>
                        <Form.Item
                        label="State"
                        name="state"
                        rules={[{required:true,message:"Please enter your state"}]}
                        >
                            <Select
                                placeholder="Select State"
                                options={[
                                    { value: "Maharashtra", label: "Maharashtra" },
                                    { value: "Karnataka", label: "Karnataka" },
                                    { value: "Delhi", label: "Delhi" }
                                ]}
                            />
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" className="w-full">Submit</Button>
                        </Form.Item>
                    </Form>

                </div>
                {message && <p className="text-center text-green-600 mt-4">{message}</p>}
            </Card>
        </div>
    )
};
export default Home;