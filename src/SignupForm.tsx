import { useForm, type SubmitHandler } from "react-hook-form";
import './signupForm.css';

interface ISignupForm {
    name: string;
    email: string;
    password: string;
}

const SignupForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<ISignupForm>();
    const onSubmit: SubmitHandler<ISignupForm> = (data: any) => console.log(data);

    return (
        <div style={{ maxWidth: "400px", margin: "auto" }}>
            <h2 className="heading">Signup Form</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Name */}
                <div className="field">
                    <label>Name</label>
                    <input
                        {...register("name", {
                            required: { value: true, message: 'Name is required'},
                            minLength: { value: 6, message: 'Enter minimum 6 characters'}
                        })}
                        placeholder="Enter your name"
                    />
                    {errors.name && <p className="error" style={{ color: "red" }}>{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="field">
                    <label>Email</label>
                    <input
                        type="email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" },
                        })}
                        placeholder="Enter your email"
                    />
                    {errors.email && <p className="error" style={{ color: "red" }}>{errors.email.message}</p>}
                </div>

                {/* Password */}
                <div className="field">
                    <label>Password</label>
                    <input
                        type="password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: { value: 6, message: "Password must be at least 6 characters" },
                        })}
                        placeholder="Enter your password"
                    />
                    {errors.password && <p className="error" style={{ color: "red" }}>{errors.password.message}</p>}
                </div>

                <button type="submit">Signup</button>
            </form>
        </div>
    );
};

export default SignupForm;
