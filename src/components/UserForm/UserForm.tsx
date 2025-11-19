import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { User, UserFormData } from "../../types/user";
import Input from "../Input/Input";
import Button from "../Button/Button";
import "./UserForm.css";

interface UserFormProps {
	user?: User | null;
	onSubmit: (data: UserFormData) => void;
	isLoading?: boolean;
}

const UserForm: React.FC<UserFormProps> = ({
	user,
	onSubmit,
	isLoading = false,
}) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<UserFormData>({
		defaultValues: {
			name: "",
			username: "",
			email: "",
			phone: "",
			address: "",
			city: "",
			zipcode: "",
			website: "",
		},
	});

	useEffect(() => {
		if (user) {
			reset({
				name: user.name,
				username: user.username,
				email: user.email,
				phone: user.phone,
				address: user.address.street,
				city: user.address.city,
				zipcode: user.address.zipcode,
				website: user.website,
			});
		}
	}, [user, reset]);

	const validatePhone = (phone: string): boolean | string => {
		if (!phone || !phone.trim()) return true;

		const digitsOnly = phone.replace(/\D/g, "");
		const hasValidStructure = /^[+\d(][\d\s.()\-x]*\d$/.test(phone.trim());

		const isValid =
			digitsOnly.length >= 7 &&
			digitsOnly.length <= 20 &&
			hasValidStructure;

		return isValid || "Please enter a valid phone number (7-20 digits)";
	};

	const validateWebsite = (website: string): boolean | string => {
		if (!website || !website.trim()) return true;

		const websiteRegex =
			/^[a-zA-Z0-9][a-zA-Z0-9-]*(\.[a-zA-Z0-9][a-zA-Z0-9-]*)+$/;

		return (
			websiteRegex.test(website.trim()) ||
			"Please enter a valid website (e.g., example.com)"
		);
	};
	return (
		<form
			className='user-form'
			onSubmit={handleSubmit(onSubmit)}
			noValidate
		>
			<div className='form-grid'>
				<Input
					label='Full Name'
					placeholder='John Gonzales'
					required
					error={errors.name?.message}
					{...register("name", {
						required: "Full name is required",
					})}
				/>

				<Input
					label='Address'
					placeholder='Refer 43'
					required
					error={errors.address?.message}
					{...register("address", {
						required: "Address is required",
					})}
				/>

				<Input
					label='Username'
					placeholder='johngonzales19'
					required
					error={errors.username?.message}
					{...register("username", {
						required: "Username is required",
					})}
				/>

				<Input
					label='City'
					placeholder='Tirana'
					required
					error={errors.city?.message}
					{...register("city", {
						required: "City is required",
					})}
				/>

				<Input
					label='Email'
					type='email'
					placeholder='johngonzales1932@gmail.com'
					required
					error={errors.email?.message}
					{...register("email", {
						required: "Email is required",
						pattern: {
							value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
							message:
								"Please enter a valid email address (e.g., user@example.com)",
						},
					})}
				/>

				<Input
					label='Zip Code'
					placeholder='1060'
					required
					error={errors.zipcode?.message}
					{...register("zipcode", {
						required: "Zip code is required",
					})}
				/>

				<Input
					label='Phone Nr'
					type='tel'
					placeholder='+355 69 78 76 054'
					required
					error={errors.phone?.message}
					{...register("phone", {
						required: "Phone number is required",
						validate: validatePhone,
					})}
				/>

				<Input
					label='Website'
					placeholder='example.com'
					error={errors.website?.message}
					{...register("website", {
						validate: validateWebsite,
					})}
				/>
			</div>

			<div className='form-actions'>
				<Button type='submit' variant='primary' disabled={isLoading}>
					{isLoading ? "Saving..." : "Save"}
				</Button>
			</div>
		</form>
	);
};

export default UserForm;
