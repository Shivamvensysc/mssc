<<<<<<< HEAD
// // import React, { useState, useEffect } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { toast, ToastContainer } from 'react-toastify';
// // import 'react-toastify/dist/ReactToastify.css';
// // import { getDistricts, getCategories, getPosts, getDisabilities, fetchCaptchaApi, validateCaptchaApi } from '../api/registrationApi'; // Adjust import path as needed
// // import { sendOtp, verifyOtp, resendOtp, triggerSetPassword, confirmSetPassword } from '../auth/cognito'; // Adjust import path as needed
// // import {
// //   registrationSchema,
// //   otpSchema,
// //   setPasswordSchema,
// //   flattenZodErrors,
// //   days,
// //   months,
// //   years,
// //   EMAIL_REGEX,
// //   MOBILE_REGEX,
// //   NOTIFICATION_DATE,
// //   MIN_AGE,
// //   calculateAgeAsOfNotification,
// //   getMaxAgeLimit,
// // } from '../schemas/registrationSchema';
// // // import {
// // //   registrationSchema,
// // //   otpSchema,
// // //   setPasswordSchema,
// // //   flattenZodErrors,
// // //   days,
// // //   months,
// // //   years,
// // //   EMAIL_REGEX,
// // //   MOBILE_REGEX,
// // // } from '../schemas/registrationSchema'; // Adjust import path as needed


// // interface RegistrationFormData {
// //   postName: string;
// //   name: string;
// //   citizen: string;
// //   dialect: string;
// //   residencyConfirmed: boolean;
// //   gender: string;
// //   maritalStatus: string;
// //   reservationCategory: string;
// //   ph: string;
// //   disabilityType: string;
// //   disability40Percent: string;
// //   dobDay: string;
// //   dobMonth: string;
// //   dobYear: string;
// //   mobile: string;
// //   email: string;
// //   district: string;
// //   captchaInput: string;
// //   govEmployee: string;
// //   experience: string;
// //   department: string;
// // }

// // type RegistrationFormErrors = Partial<Record<keyof RegistrationFormData, string>>;

// // type SetPasswordField = 'code' | 'newPassword' | 'confirmNewPassword';
// // type SetPasswordFormState = Record<SetPasswordField, string>;
// // type SetPasswordErrors = Partial<Record<SetPasswordField, string>>;

// // interface District {
// //   districtId: number;
// //   stateId: number;
// //   districtName: string;
// //   isActive: boolean;
// // }

// // interface Category {
// //   value: number;
// //   label: string;
// //   subCategories: any[];
// // }

// // interface Post {
// //   postId: number;
// //   postName: string;
// //   isActive: boolean;
// // }

// // interface Disability {
// //   disabilityId: number;
// //   disabilityName: string;
// //   isActive: boolean;
// // }

// // const initialFormData: RegistrationFormData = {
// //   postName: '',
// //   name: '',
// //   citizen: 'Yes',
// //   dialect: '',
// //   residencyConfirmed: false,
// //   gender: '',
// //   maritalStatus: '',
// //   reservationCategory: '',
// //   ph: '',
// //   disabilityType: '',
// //   disability40Percent: '',
// //   dobDay: '',
// //   dobMonth: '',
// //   dobYear: '',
// //   mobile: '',
// //   email: '',
// //   district: '',
// //   captchaInput: '',
// //   govEmployee: '',
// //   experience: '',
// //   department: '',
// // };

// // const initialSetPasswordForm: SetPasswordFormState = {
// //   code: '',
// //   newPassword: '',
// //   confirmNewPassword: '',
// // };

// // /** Small helper so every field renders its inline error the same way. */
// // const FieldError = ({ message }: { message?: string }) =>
// //   message ? <p className="text-error font-label-sm text-[12px] mt-1">{message}</p> : null;

// // /** Red asterisk marker used next to every mandatory field's label. */
// // const RequiredMark = () => (
// //   <span className="text-error" aria-hidden="true">
// //     {' '}
// //     *
// //   </span>
// // );

// // export default function RegistrationForm() {
// //   const navigate = useNavigate(); 
// //   const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
// //   const [errors, setErrors] = useState<RegistrationFormErrors>({});
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [currentStep, setCurrentStep] = useState(1);

// //   // ---- CAPTCHA State ----
// //   const [captchaId, setCaptchaId] = useState<string>('');
// //   const [captchaSvg, setCaptchaSvg] = useState<string>('');
// //   const [captchaLoading, setCaptchaLoading] = useState<boolean>(false);
// //   const [isValidatingCaptcha, setIsValidatingCaptcha] = useState<boolean>(false);

// //   // State for API data
// //   const [districts, setDistricts] = useState<District[]>([]);
// //   const [categories, setCategories] = useState<Category[]>([]);
// //   const [posts, setPosts] = useState<Post[]>([]);
// //   const [disabilities, setDisabilities] = useState<Disability[]>([]);
// //   const [loading, setLoading] = useState({
// //     districts: false,
// //     categories: false,
// //     posts: false,
// //     disabilities: false
// //   });
// //   const [error, setError] = useState({
// //     districts: '',
// //     categories: '',
// //     posts: '',
// //     disabilities: ''
// //   });

// //   // ---- Cognito OTP verification state ----
// //   const [showOtpModal, setShowOtpModal] = useState(false);
// //   const [otpValue, setOtpValue] = useState('');
// //   const [otpError, setOtpError] = useState<string | undefined>(undefined);
// //   const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
// //   const [isResendingOtp, setIsResendingOtp] = useState(false);
// //   const [resendCooldown, setResendCooldown] = useState(0);
// //   const [otpTimer, setOtpTimer] = useState(180); // 3-minute timer in seconds

// //   // ---- Disclaimer Modal state ----
// //   const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

// //   // ---- Post-verification "set your password" state ----
// //   const [showSetPasswordModal, setShowSetPasswordModal] = useState(false);
// //   const [setPasswordForm, setSetPasswordForm] = useState<SetPasswordFormState>(initialSetPasswordForm);
// //   const [setPasswordErrors, setSetPasswordErrors] = useState<SetPasswordErrors>({});
// //   const [isSettingPassword, setIsSettingPassword] = useState(false);
// //   const [isResendingSetPasswordCode, setIsResendingSetPasswordCode] = useState(false);
// //   const [setPasswordResendCooldown, setSetPasswordResendCooldown] = useState(0);
// //   const [showNewPassword, setShowNewPassword] = useState(false);
// //   const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

// //   // ---- Success Modal State ----
// //   const [showSuccessModal, setShowSuccessModal] = useState(false);
// //   const [successMessage, setSuccessMessage] = useState({ title: '', body: '' });

// //   // Backend CAPTCHA Fetch
// //   const fetchCaptcha = async () => {
// //     try {
// //       setCaptchaLoading(true);
// //       const response = await fetchCaptchaApi();
// //       const data = response.data;

// //       if (response.status !== 200 || !data.success) {
// //         throw new Error(data.message || "Failed to load CAPTCHA");
// //       }

// //       setCaptchaId(data.captchaId);
// //       setCaptchaSvg(data.captchaSvg);
// //       setFormData((prev) => ({ ...prev, captchaInput: "" }));
// //       setErrors((prev) => ({ ...prev, captchaInput: undefined }));
// //     } catch (err: any) {
// //       console.error("CAPTCHA error:", err);
// //       const msg = err?.response?.data?.message || err?.message || "Failed to load CAPTCHA. Please refresh.";
// //       setErrors((prev) => ({ ...prev, captchaInput: msg }));
// //       toast.error(msg);
// //     } finally {
// //       setCaptchaLoading(false);
// //     }
// //   };

// //   // Fetch disability types (GET /api/v1/disabilities).
// //   const fetchDisabilities = async () => {
// //     if (disabilities.length > 0) return; // already loaded — avoid refetching

// //     setLoading(prev => ({ ...prev, disabilities: true }));
// //     try {
// //       const disabilitiesData = await getDisabilities();
// //       const rawList = Array.isArray(disabilitiesData?.data?.disabilities)
// //         ? disabilitiesData.data.disabilities
// //         : Array.isArray(disabilitiesData?.data)
// //         ? disabilitiesData.data
// //         : Array.isArray(disabilitiesData)
// //         ? disabilitiesData
// //         : [];
// //       if (rawList.length > 0 || disabilitiesData?.success) {
// //         setDisabilities(rawList);
// //         setError(prev => ({ ...prev, disabilities: '' }));
// //       } else {
// //         setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
// //       }
// //     } catch (err) {
// //       setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
// //       console.error('Error fetching disabilities:', err);
// //     } finally {
// //       setLoading(prev => ({ ...prev, disabilities: false }));
// //     }
// //   };

// //   // Fetch districts, categories, posts, and initial CAPTCHA on mount
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       // Fetch districts
// //       setLoading(prev => ({ ...prev, districts: true }));
// //       try {
// //         const districtsData = await getDistricts();
// //         if (districtsData.success) {
// //           setDistricts(districtsData.data);
// //           setError(prev => ({ ...prev, districts: '' }));
// //         } else {
// //           setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
// //         }
// //       } catch (err) {
// //         setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
// //         console.error('Error fetching districts:', err);
// //       } finally {
// //         setLoading(prev => ({ ...prev, districts: false }));
// //       }

// //       // Fetch categories
// //       setLoading(prev => ({ ...prev, categories: true }));
// //       try {
// //         const categoriesData = await getCategories();
// //         if (categoriesData.success) {
// //           setCategories(categoriesData.data);
// //           setError(prev => ({ ...prev, categories: '' }));
// //         } else {
// //           setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
// //         }
// //       } catch (err) {
// //         setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
// //         console.error('Error fetching categories:', err);
// //       } finally {
// //         setLoading(prev => ({ ...prev, categories: false }));
// //       }

// //       // Fetch posts (GET /api/v1/posts)
// //       setLoading(prev => ({ ...prev, posts: true }));
// //       try {
// //         const postsData = await getPosts();
// //         const rawList = Array.isArray(postsData?.data?.posts)
// //           ? postsData.data.posts
// //           : Array.isArray(postsData?.data)
// //           ? postsData.data
// //           : Array.isArray(postsData)
// //           ? postsData
// //           : [];
// //         if (rawList.length > 0 || postsData?.success) {
// //           setPosts(rawList);
// //           const firstPostName = rawList[0]?.postName ?? rawList[0]?.name ?? rawList[0]?.title ?? rawList[0]?.post_name ?? '';
// //           setFormData(prev => ({ ...prev, postName: firstPostName }));
// //           setError(prev => ({ ...prev, posts: '' }));
// //         } else {
// //           setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
// //         }
// //       } catch (err) {
// //         setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
// //         console.error('Error fetching posts:', err);
// //       } finally {
// //         setLoading(prev => ({ ...prev, posts: false }));
// //       }
      
// //       // Fetch initial CAPTCHA
// //       await fetchCaptcha();
// //     };

// //     fetchData();
// //   }, []);

// //   // Countdown for the OTP modal's "Resend code" button.
// //   useEffect(() => {
// //     if (resendCooldown <= 0) return;
// //     const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
// //     return () => clearInterval(timer);
// //   }, [resendCooldown]);

// //   // ADDED LOGIC: 3-Minute countdown for the OTP Modal
// //   useEffect(() => {
// //     if (!showOtpModal || otpTimer <= 0) return;
// //     const timer = setInterval(() => setOtpTimer((c) => c - 1), 1000);
// //     return () => clearInterval(timer);
// //   }, [showOtpModal, otpTimer]);

// //   const formatTime = (seconds: number) => {
// //     const m = Math.floor(seconds / 60);
// //     const s = seconds % 60;
// //     return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
// //   };

// //   // Countdown for the set-password modal's "Resend code" button.
// //   useEffect(() => {
// //     if (setPasswordResendCooldown <= 0) return;
// //     const timer = setInterval(() => setSetPasswordResendCooldown((c) => c - 1), 1000);
// //     return () => clearInterval(timer);
// //   }, [setPasswordResendCooldown]);

// //   // Real-time Date of Birth Validation (onChange)
// //   // useEffect(() => {
// //   //   const { dobDay, dobMonth, dobYear } = formData;
    
// //   //   // Only run validation if all three fields have a value selected
// //   //   if (dobDay && dobMonth && dobYear) {
// //   //     const day = parseInt(dobDay, 10);
// //   //     const year = parseInt(dobYear, 10);
      
// //   //     const isNumericMonth = !isNaN(Number(dobMonth));
// //   //     const monthIndex = isNumericMonth
// //   //       ? parseInt(dobMonth, 10) - 1
// //   //       : new Date(`${dobMonth} 1, 2000`).getMonth();

// //   //     const dobObj = new Date(year, monthIndex, day);
      
// //   //     // 1. Check if it's a real calendar date (e.g. not Feb 30th)
// //   //     const isValidDate =
// //   //       dobObj.getFullYear() === year &&
// //   //       dobObj.getMonth() === monthIndex &&
// //   //       dobObj.getDate() === day;

// //   //     if (!isValidDate) {
// //   //       setErrors((prev) => ({ ...prev, dobDay: "Invalid date selected." }));
// //   //       return;
// //   //     }

// //   //     // 2. Check if the date is in the future
// //   //     const today = new Date();
// //   //     if (dobObj > today) {
// //   //       setErrors((prev) => ({ ...prev, dobDay: "Date of birth cannot be in the future." }));
// //   //       return;
// //   //     }

// //   //     // 3. Calculate exact age
// //   //     let age = today.getFullYear() - dobObj.getFullYear();
// //   //     const monthDiff = today.getMonth() - dobObj.getMonth();
      
// //   //     if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobObj.getDate())) {
// //   //       age--;
// //   //     }

// //   //     // 4. Apply min/max age rules
// //   //     if (age < 18) {
// //   //       setErrors((prev) => ({ ...prev, dobDay: "Candidate must be at least 18 years old." }));
// //   //     } else if (age > 38) {
// //   //       setErrors((prev) => ({ ...prev, dobDay: "Age cannot exceed 38 years." }));
// //   //     } else {
// //   //       // If everything is valid, clear the errors
// //   //       setErrors((prev) => ({ 
// //   //         ...prev, 
// //   //         dobDay: undefined, 
// //   //         dobMonth: undefined, 
// //   //         dobYear: undefined 
// //   //       }));
// //   //     }
// //   //   }
// //   // }, [formData.dobDay, formData.dobMonth, formData.dobYear]);

// // // Real-time Date of Birth Validation (onChange)
// //   useEffect(() => {
// //     const { dobDay, dobMonth, dobYear } = formData;

// //     if (dobDay && dobMonth && dobYear) {
// //       const day = parseInt(dobDay, 10);
// //       const year = parseInt(dobYear, 10);
// //       const monthIndex = months.indexOf(dobMonth);

// //       const dobObj = new Date(year, monthIndex, day);

// //       const isValidDate =
// //         dobObj.getFullYear() === year &&
// //         dobObj.getMonth() === monthIndex &&
// //         dobObj.getDate() === day;

// //       if (!isValidDate) {
// //         setErrors((prev) => ({ ...prev, dobDay: "Invalid date selected." }));
// //         return;
// //       }

// //       // Age is computed as on the date of notification (20-07-2026) —
// //       // the same fixed reference date the zod schema uses, not "today".
// //       if (dobObj > NOTIFICATION_DATE) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobDay: "Date of birth cannot be after the date of notification (20-07-2026).",
// //         }));
// //         return;
// //       }

// //       const age = calculateAgeAsOfNotification(dobDay, dobMonth, dobYear);
// //       const maxAgeLimit = getMaxAgeLimit({
// //         reservationCategory: formData.reservationCategory,
// //         govEmployee: formData.govEmployee,
// //         experience: formData.experience,
// //       });

// //       if (age === null) {
// //         setErrors((prev) => ({ ...prev, dobDay: "Invalid date selected." }));
// //       } else if (age < MIN_AGE) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobDay: `Candidate must be at least ${MIN_AGE} years old as on the date of notification (20-07-2026).`,
// //         }));
// //       } else if (age > maxAgeLimit) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobDay:
// //             maxAgeLimit > 38
// //               ? `Age cannot exceed ${maxAgeLimit} years (including applicable relaxation) as on the date of notification (20-07-2026).`
// //               : `Age cannot exceed 38 years as on the date of notification (20-07-2026).`,
// //         }));
// //       } else {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobDay: undefined,
// //           dobMonth: undefined,
// //           dobYear: undefined,
// //         }));
// //       }
// //     }
// //   }, [
// //     formData.dobDay,
// //     formData.dobMonth,
// //     formData.dobYear,
// //     formData.reservationCategory,
// //     formData.govEmployee,
// //     formData.experience,
// //   ]);

// //   // Dynamically calculate max valid days for the chosen month/year
// //   const getMaxDaysInSelectedMonth = () => {
// //     const { dobMonth, dobYear } = formData;
// //     if (!dobMonth) return 31; // Default to 31 if no month is selected yet
    
// //     const isNumericMonth = !isNaN(Number(dobMonth));
// //     const monthIndex = isNumericMonth
// //       ? parseInt(dobMonth, 10) - 1
// //       : new Date(`${dobMonth} 1, 2000`).getMonth();
    
// //     // Default to a leap year (2024) if no year is selected so 29th is selectable for Feb
// //     const year = dobYear ? parseInt(dobYear, 10) : 2024; 
    
// //     // JavaScript date trick: Day 0 of the next month returns the last day of the current month
// //     return new Date(year, monthIndex + 1, 0).getDate();
// //   };

// //   // Reset selected Day if the user changes Month/Year to something shorter
// //   useEffect(() => {
// //     const maxDays = getMaxDaysInSelectedMonth();
// //     if (formData.dobDay && parseInt(formData.dobDay, 10) > maxDays) {
// //       setFormData((prev) => ({ ...prev, dobDay: '' }));
// //     }
// //   }, [formData.dobMonth, formData.dobYear]);

// //   // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
// //   //   const { name, value } = e.target;
// //   //   setFormData((prev) => ({ ...prev, [name]: value }));
// //   //   setErrors((prev) => ({ ...prev, [name]: undefined }));
// //   // };

// //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
// //     const { name, value } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: value }));
    
// //     // Add real-time validation for dialect
// //     if (name === 'dialect' && value === 'No') {
// //       setErrors((prev) => ({ ...prev, [name]: "You are not eligible for this post." }));
// //     } else {
// //       setErrors((prev) => ({ ...prev, [name]: undefined }));
// //     }
// //   };

// //   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { name, checked } = e.target;
// //     setFormData((prev) => ({ ...prev, [name]: checked }));
// //     setErrors((prev) => ({ ...prev, [name]: undefined }));
// //   };

// //   /* ---------------- PH (Physically Handicapped) live handling ---------------- */
// //   // Disables and resets children logic if NO
// //   const handlePhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       ph: value,
// //       disability40Percent: value === 'Yes' ? prev.disability40Percent : '',
// //       disabilityType: value === 'Yes' ? prev.disabilityType : '',
// //     }));
// //     setErrors((prev) => ({
// //       ...prev,
// //       ph: undefined,
// //       disability40Percent: undefined,
// //       disabilityType: undefined,
// //     }));
// //   };

// //   /* ---------------- 40% Disability live handling ---------------- */
// //   // Only shows type of disability if user hits YES to 40%
// //   const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       disability40Percent: value,
// //       disabilityType: value === 'Yes' ? prev.disabilityType : '', // Clear if 'No'
// //     }));
// //     setErrors((prev) => ({
// //       ...prev,
// //       disability40Percent: undefined,
// //       disabilityType: undefined,
// //     }));

// //     if (value === 'Yes') {
// //       fetchDisabilities();
// //     }
// //   };

// //   /* ---------------- Government Employee live handling ---------------- */
// //   const handleGovEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const { value } = e.target;
// //     setFormData((prev) => ({
// //       ...prev,
// //       govEmployee: value,
// //       experience: value === 'Yes' ? prev.experience : '',
// //       department: value === 'Yes' ? prev.department : '',
// //     }));
// //     setErrors((prev) => ({
// //       ...prev,
// //       govEmployee: undefined,
// //       experience: undefined,
// //       department: undefined,
// //     }));
// //   };

// //   /* ---------------- Experience live validation ---------------- */
// //   const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const value = e.target.value.replace(/\D/g, '').slice(0, 2);
// //     setFormData((prev) => ({ ...prev, experience: value }));
// //     setErrors((prev) => ({ ...prev, experience: undefined }));
// //   };

// //   /* ---------------- Department live validation ---------------- */
// //   const handleDepartmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
// //     setFormData((prev) => ({ ...prev, department: value }));
// //     setErrors((prev) => ({ ...prev, department: undefined }));
// //   };

// //   /* ---------------- Name live validation ---------------- */
// //   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
// //     setFormData((prev) => ({ ...prev, name: value }));
// //     setErrors((prev) => ({ ...prev, name: undefined }));
// //   };

// //   /* ---------------- Mobile / Confirm-mobile live validation ---------------- */
// //   const getMobileHint = (value: string): string | undefined => {
// //     if (!value) return undefined;
// //     if (value.startsWith('0') || value.startsWith('+91') || value.startsWith('91')) {
// //       return "Do not prefix '0' or '+91' before the mobile no.";
// //     }
// //     if (!MOBILE_REGEX.test(value)) {
// //       return 'Enter a valid 10-digit mobile number starting with 6-9.';
// //     }
// //     return undefined;
// //   };

// //   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const value = e.target.value.replace(/\D/g, '').slice(0, 10);
// //     setFormData((prev) => ({ ...prev, mobile: value }));
// //     setErrors((prev) => ({
// //       ...prev,
// //       mobile: getMobileHint(value),
// //     }));
// //   };

// //   /* ---------------- Email live validation ---------------- */
// //   const getEmailHint = (value: string): string | undefined => {
// //     if (!value) return undefined;
// //     if (!EMAIL_REGEX.test(value.trim())) {
// //       return 'Enter a valid email address.';
// //     }
// //     return undefined;
// //   };

// //   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const value = e.target.value;
// //     setFormData((prev) => ({ ...prev, email: value }));
// //     setErrors((prev) => ({
// //       ...prev,
// //       email: getEmailHint(value),
// //     }));
// //   };

// //   const blockPaste = (e: React.ClipboardEvent<HTMLInputElement>) => e.preventDefault();

// //   // Backend CAPTCHA Validation
// //   const validateCaptcha = async (): Promise<boolean> => {
// //     if (!captchaId) {
// //       const msg = "Please refresh CAPTCHA";
// //       setErrors((prev) => ({ ...prev, captchaInput: msg }));
// //       toast.warn(msg);
// //       return false;
// //     }

// //     if (!formData.captchaInput.trim()) {
// //       const msg = "Please enter CAPTCHA";
// //       setErrors((prev) => ({ ...prev, captchaInput: msg }));
// //       toast.warn(msg);
// //       return false;
// //     }

// //     try {
// //       setIsValidatingCaptcha(true);
// //       const response = await validateCaptchaApi(captchaId, formData.captchaInput.trim());
// //       const data = response.data;

// //       if (response.status !== 200 || !data.success) {
// //         const msg = data.message || "Invalid CAPTCHA. Please try again.";
// //         setErrors((prev) => ({ ...prev, captchaInput: msg }));
// //         toast.error(msg);
// //         await fetchCaptcha();
// //         return false;
// //       }

// //       return true;
// //     } catch (err: any) {
// //       console.error("CAPTCHA validation error:", err);
// //       const msg = err?.response?.data?.message || err?.message || "Failed to validate CAPTCHA";
// //       setErrors((prev) => ({ ...prev, captchaInput: msg }));
// //       toast.error(msg);
// //       await fetchCaptcha();
// //       return false;
// //     } finally {
// //       setIsValidatingCaptcha(false);
// //     }
// //   };

// //  const handleStep1Submit = async () => {
// //     if (formData.dobDay && formData.dobMonth && formData.dobYear) {
// //       const day = parseInt(formData.dobDay, 10);
// //       const year = parseInt(formData.dobYear, 10);
// //       const monthIndex = months.indexOf(formData.dobMonth);

// //       const dateObj = new Date(year, monthIndex, day);

// //       const isValidDate =
// //         dateObj.getFullYear() === year &&
// //         dateObj.getMonth() === monthIndex &&
// //         dateObj.getDate() === day;

// //       if (!isValidDate) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobDay: "Invalid date selected .",
// //         }));
// //         toast.error('Please select a valid Date of Birth.');
// //         return;
// //       }

// //       // Age is computed as on the date of notification (20-07-2026),
// //       // same fixed reference date the zod schema uses.
// //       if (dateObj > NOTIFICATION_DATE) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobYear: "Date of birth cannot be after the date of notification (20-07-2026).",
// //         }));
// //         toast.error('Date of birth cannot be after the date of notification.');
// //         return;
// //       }

// //       const age = calculateAgeAsOfNotification(formData.dobDay, formData.dobMonth, formData.dobYear);
// //       const maxAgeLimit = getMaxAgeLimit({
// //         reservationCategory: formData.reservationCategory,
// //         govEmployee: formData.govEmployee,
// //         experience: formData.experience,
// //       });

// //       if (age !== null && age < MIN_AGE) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobYear: `Candidate must be at least ${MIN_AGE} years old as on the date of notification (20-07-2026).`,
// //         }));
// //         toast.error(`You must be at least ${MIN_AGE} years old to apply.`);
// //         return;
// //       }

// //       if (age !== null && age > maxAgeLimit) {
// //         setErrors((prev) => ({
// //           ...prev,
// //           dobYear:
// //             maxAgeLimit > 38
// //               ? `Age cannot exceed ${maxAgeLimit} years (including applicable relaxation).`
// //               : `Age cannot exceed 38 years.`,
// //         }));
// //         toast.error(
// //           maxAgeLimit > 38
// //             ? `You must be ${maxAgeLimit} years old or younger (including applicable relaxation) to apply.`
// //             : 'You must be 38 years old or younger to apply.'
// //         );
// //         return;
// //       }
// //     }

// //     const result = registrationSchema.safeParse(formData);

// //     if (!result.success) {
// //       setErrors(flattenZodErrors(result.error));
// //       toast.error('Please fix the highlighted fields before continuing.');
// //       return;
// //     }

// //     const isCaptchaValid = await validateCaptcha();
// //     if (!isCaptchaValid) {
// //       return;
// //     }

// //     setErrors({});
// //     setIsSubmitting(true);
// //     try {
// //       await sendOtp(result.data);
// //       toast.success('OTP sent! Please check your email to verify your account.');
// //       setOtpValue('');
// //       setOtpError(undefined);
// //       setOtpTimer(180); // Reset timer to 3 mins
// //       setShowOtpModal(true);
// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Something went wrong while registering. Please try again.';
// //       toast.error(message);
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleVerifyOtp = async () => {
// //     const result = otpSchema.safeParse({ otp: otpValue });
// //     if (!result.success) {
// //       setOtpError(result.error.issues[0]?.message ?? 'Enter a valid code');
// //       return;
// //     }

// //     setIsVerifyingOtp(true);
// //     try {
// //       await verifyOtp(formData.email, result.data.otp);
// //       toast.success('Email verified successfully!');
// //       setShowOtpModal(false);
// //       setOtpValue('');
// //       setOtpError(undefined);

// //       // Show disclaimer modal before setting the password
// //       setShowDisclaimerModal(true);
// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Invalid or expired code. Please try again.';
// //       setOtpError(message);
// //       toast.error(message);
// //     } finally {
// //       setIsVerifyingOtp(false);
// //     }
// //   };

// //   const handleDisclaimerAccept = async () => {
// //     setShowDisclaimerModal(false);

// //     setSetPasswordForm(initialSetPasswordForm);
// //     setSetPasswordErrors({});
// //     setShowSetPasswordModal(true);
    
// //     try {
// //       await triggerSetPassword(formData.email);
// //       toast.info('Enter the code we just emailed you to set your password.');
// //     } catch (spErr) {
// //       const message = spErr instanceof Error ? spErr.message : 'Could not send the password-setup code.';
// //       toast.error(message);
// //     }
// //   };

// //   const handleResendOtp = async () => {
// //     if (resendCooldown > 0) return;
// //     setIsResendingOtp(true);
// //     try {
// //       await resendOtp(formData.email);
// //       toast.success('A new verification code has been sent to your email.');
// //       setResendCooldown(30);
// //       setOtpTimer(180); // Reset the visual 3-minute timer
// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
// //       toast.error(message);
// //     } finally {
// //       setIsResendingOtp(false);
// //     }
// //   };

// //   /* ---------------- Set-password modal handlers ---------------- */

// //   const handleSetPasswordFieldChange = (field: SetPasswordField, value: string) => {
// //     setSetPasswordForm((prev) => ({ ...prev, [field]: value }));
// //     setSetPasswordErrors((prev) => ({ ...prev, [field]: undefined }));
// //   };

// //   const handleSetPasswordSubmit = async () => {
// //     const result = setPasswordSchema.safeParse(setPasswordForm);
// //     if (!result.success) {
// //       setSetPasswordErrors(flattenZodErrors(result.error));
// //       return;
// //     }

// //     setIsSettingPassword(true);
// //     try {
// //       await confirmSetPassword(formData.email, result.data.code, result.data.newPassword);
// //       toast.success('Password set successfully! You can now log in with it.');
// //       setShowSetPasswordModal(false);
// //       setSetPasswordForm(initialSetPasswordForm);
// //       navigate('/login');
      
// //       setSuccessMessage({
// //         title: 'Registration Successful!',
// //         body: 'Your account has been created and password set successfully. You can now log in.'
// //       });
// //       setShowSuccessModal(true);
      
// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Failed to set password. Please check the code and try again.';
// //       toast.error(message);
// //     } finally {
// //       setIsSettingPassword(false);
// //     }
// //   };

// //   const handleResendSetPasswordCode = async () => {
// //     if (setPasswordResendCooldown > 0) return;
// //     setIsResendingSetPasswordCode(true);
// //     try {
// //       await triggerSetPassword(formData.email);
// //       toast.success('A new code has been sent to your email.');
// //       setSetPasswordResendCooldown(30);
// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
// //       toast.error(message);
// //     } finally {
// //       setIsResendingSetPasswordCode(false);
// //     }
// //   };

// //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();

// //     if (currentStep === 1) {
// //       await handleStep1Submit();
// //       return;
// //     }

// //     setIsSubmitting(true);
// //     try {
// //       console.log('Final Application submitted:', formData);
// //       await new Promise((resolve) => setTimeout(resolve, 1500));
// //       toast.success('Application submitted successfully!');
      
// //       setSuccessMessage({
// //         title: 'Application Submitted!',
// //         body: 'Your application has been submitted successfully.'
// //       });
// //       setShowSuccessModal(true);

// //     } catch (err) {
// //       const message = err instanceof Error ? err.message : 'Failed to submit application. Please try again.';
// //       toast.error(message);
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   return (
// //     <div className="bg-background min-h-screen font-body-md text-on-surface">

// //       <ToastContainer position="top-right" autoClose={4000} newestOnTop pauseOnHover />
 
// //       {/* 2. Hero Section */}
// //       <header className="pt-24 pb-40 bg-[#0076b6] relative overflow-hidden flex flex-col items-center justify-center">
// //         <div className="relative z-10 text-center">
// //           <h1 className="text-3xl md:text-4xl font-bold font-poppins tracking-tight text-white mb-2">
// //             Registration
// //           </h1>
// //         </div>
// //         {currentStep === 2 && (
// //           <div className="absolute top-2 left-10 opacity-10">
              
// //           </div>
// //         )}
// //       </header>

// //       {/* 3. Main Form Island */}
// //       <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-32 pb-24 relative z-20">
// //         <div className="bg-white shadow-island rounded-[16px] p-8 md:p-12 transition-transform duration-300 hover:shadow-xl">
// //           <form className={currentStep === 1 ? "space-y-12" : ""} onSubmit={handleSubmit} noValidate>
            
// //             {/* ======================================================== */}
// //             {/* STEP 1: INITIAL REGISTRATION CONTENT                    */}
// //             {/* ======================================================== */}
// //             {currentStep === 1 && (
// //               <>
// //                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
// //                   {/* Left Column */}
// //                   <div className="space-y-8">
// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Post Name<RequiredMark /></label>
// //                       <div className="relative">
// //                         <select
// //                           name="postName"
// //                           value={formData.postName}
// //                           onChange={handleInputChange}
// //                           className="w-full py-2.5 px-4 bg-gray-100 border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none cursor-not-allowed text-gray-500"
// //                           disabled 
// //                         >
// //                           <option value="" hidden disabled>{loading.posts ? 'Loading...' : 'Please Select'}</option>
// //                           {posts.map((post: any, idx: number) => {
// //                             const label = post.postName ?? post.name ?? post.title ?? post.post_name ?? '';
// //                             const key = post.postId ?? post.id ?? post.post_id ?? idx;
// //                             return (
// //                               <option key={key} value={label}>
// //                                 {label}
// //                               </option>
// //                             );
// //                           })}
// //                         </select>
// //                         <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                       </div>
// //                       {error.posts && (
// //                         <p className="text-error font-label-sm text-[12px] mt-1">{error.posts}</p>
// //                       )}
// //                       <FieldError message={errors.postName} />
// //                     </div>

// //                     <div className="space-y-4">
// //                       <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Are you a citizen of India?<RequiredMark /></p>
// //                       <div className="flex gap-6">
// //                         {['Yes'].map((opt) => (
// //                           <label key={opt} className="flex items-center gap-2 cursor-not-allowed group">
// //                             <input
// //                               type="radio"
// //                               name="citizen"
// //                               value={opt}
// //                               checked={formData.citizen === opt}
// //                               onChange={handleInputChange}
// //                               disabled 
// //                               className="w-5 h-5 text-[#0076b6] border-outline disabled:opacity-60 disabled:cursor-not-allowed"
// //                             />
// //                             <span className="font-body-md text-gray-500">{opt}</span>
// //                           </label>
// //                         ))}
// //                       </div>
// //                       <FieldError message={errors.citizen} />
// //                     </div>

// //                     <div className="space-y-4">
// //                       <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Can you speak Manipuri or any tribal dialect of Manipur?<RequiredMark /></p>
// //                       <div className="flex gap-6">
// //                         {['Yes', 'No'].map((opt) => (
// //                           <label key={opt} className="flex items-center gap-2 cursor-pointer group">
// //                             <input
// //                               type="radio"
// //                               name="dialect"
// //                               value={opt}
// //                               checked={formData.dialect === opt}
// //                               onChange={handleInputChange}
// //                               className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6]"
// //                             />
// //                             <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
// //                           </label>
// //                         ))}
// //                       </div>
// //                       <FieldError message={errors.dialect} />
// //                     </div>

// //                     <div className="space-y-4">
// //                       <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">The candidate must be a permanent resident of Manipur.<RequiredMark /></p>
// //                       <label className="flex items-center gap-3 cursor-pointer group">
// //                         <input
// //                           type="checkbox"
// //                           name="residencyConfirmed"
// //                           checked={formData.residencyConfirmed}
// //                           onChange={handleCheckboxChange}
// //                           className="w-5 h-5 text-[#0076b6] border-outline rounded focus:ring-[#0076b6]"
// //                         />
// //                         <span className="font-body-md text-on-surface ">I hereby confirm that i am a permanent resident of Manipur.</span>
// //                       </label>
// //                       <FieldError message={errors.residencyConfirmed} />
// //                     </div>

// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //                       <div>
// //                         <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Gender<RequiredMark /></label>
// //                         <div className="relative">
// //                           <select
// //                             name="gender"
// //                             value={formData.gender}
// //                             onChange={handleInputChange}
// //                             className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                           >
// //                             <option value="" disabled hidden>Please Select</option>
// //                             <option value="male">Male</option>
// //                             <option value="female">Female</option>
// //                              <option value="transgender">Transgender</option>
// //                           </select>
// //                           <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                         </div>
// //                         <FieldError message={errors.gender} />
// //                       </div>
// //                       <div>
// //                         <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Marital Status<RequiredMark /></label>
// //                         <div className="relative">
// //                           <select
// //                             name="maritalStatus"
// //                             value={formData.maritalStatus}
// //                             onChange={handleInputChange}
// //                             className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                           >
// //                             <option value="" disabled hidden>Please Select</option>
// //                             <option value="single">Married</option>
// //                             <option value="married">Unmarried</option>
// //                            <option value="divorced">Widows/Divorced women/women judicialy separated and who are not remarried</option>
// //                           </select>
// //                           <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                         </div>
// //                         <FieldError message={errors.maritalStatus} />
// //                       </div>
// //                     </div>

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Reservation Category<RequiredMark /></label>
// //                       <div className="relative">
// //                         <select
// //                           name="reservationCategory"
// //                           value={formData.reservationCategory}
// //                           onChange={handleInputChange}
// //                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                           disabled={loading.categories}
// //                         >
// //                           <option value="" disabled hidden>
// //                             {loading.categories ? 'Loading...' : 'Please Select'}
// //                           </option>
// //                           {categories.map((category) => (
// //                             <option key={category.value} value={category.label}>
// //                               {category.label}
// //                             </option>
// //                           ))}
// //                         </select>
// //                         <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                       </div>
// //                       {error.categories && (
// //                         <p className="text-error font-label-sm text-[12px] mt-1">{error.categories}</p>
// //                       )}
// //                       <FieldError message={errors.reservationCategory} />
// //                     </div>

// //                     <div className="space-y-4">
// //                       <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Physically Handicapped (PH)<RequiredMark /></p>
// //                       <div className="flex gap-6">
// //                         {['Yes', 'No'].map((opt) => (
// //                           <label key={`ph-${opt}`} className="flex items-center gap-2 cursor-pointer group">
// //                             <input
// //                               type="radio"
// //                               name="ph"
// //                               value={opt}
// //                               checked={formData.ph === opt}
// //                               onChange={handlePhChange}
// //                               className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6]"
// //                             />
// //                             <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
// //                           </label>
// //                         ))}
// //                       </div>
// //                       {formData.ph === 'Yes' && (
// //                         <p className="text-error font-label-sm text-[12px] italic">[Must have a minimum of 40% specified disability]</p>
// //                       )}
// //                       <FieldError message={errors.ph} />

// //                       {formData.ph === 'Yes' && (
// //                         <div className="space-y-4 pt-2">
// //                           <div className="space-y-2">
// //                             <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Are you a person with 40% disability?<RequiredMark /></p>
// //                             <div className="flex gap-6">
// //                               {['Yes', 'No'].map((opt) => (
// //                                 <label key={`ph90-${opt}`} className="flex items-center gap-2 cursor-pointer group">
// //                                   <input
// //                                     type="radio"
// //                                     name="disability40Percent"
// //                                     value={opt}
// //                                     checked={formData.disability40Percent === opt}
// //                                     onChange={handleDisability40PercentChange}
// //                                     className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6]"
// //                                   />
// //                                   <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
// //                                 </label>
// //                               ))}
// //                             </div>
// //                             <FieldError message={errors.disability40Percent} />
// //                           </div>

// //                           {formData.disability40Percent === 'Yes' && (
// //                             <div>
// //                               <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Type of Disability<RequiredMark /></label>
// //                               <div className="relative">
// //                                 <select
// //                                   name="disabilityType"
// //                                   value={formData.disabilityType}
// //                                   onChange={handleInputChange}
// //                                   className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                                   disabled={loading.disabilities}
// //                                 >
// //                                   <option value="" disabled hidden>
// //                                     {loading.disabilities ? 'Loading...' : 'Please Select'}
// //                                   </option>
// //                                   {disabilities.map((disability: any, idx: number) => {
// //                                     const label = disability.disabilityName ?? disability.name ?? disability.label ?? disability.type ?? '';
// //                                     const key = disability.disabilityId ?? disability.id ?? idx;
// //                                     return (
// //                                       <option key={key} value={label}>
// //                                         {label}
// //                                       </option>
// //                                     );
// //                                   })}
// //                                 </select>
// //                                 <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                               </div>
// //                               {error.disabilities && (
// //                                 <p className="text-error font-label-sm text-[12px] mt-1">{error.disabilities}</p>
// //                               )}
// //                               <FieldError message={errors.disabilityType} />
// //                             </div>
// //                           )}
// //                         </div>
// //                       )}
// //                     </div>

// //                     <div className="space-y-4">
// //                       <p className="font-label-md text-[14px] font-semibold text-on-surface-variant">Are you a State Government Employee?<RequiredMark /></p>
// //                       <div className="flex gap-6">
// //                         {['Yes', 'No'].map((opt) => (
// //                           <label key={`gov-${opt}`} className="flex items-center gap-2 cursor-pointer group">
// //                             <input
// //                               type="radio"
// //                               name="govEmployee"
// //                               value={opt}
// //                               checked={formData.govEmployee === opt}
// //                               onChange={handleGovEmployeeChange}
// //                               className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6]"
// //                             />
// //                             <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
// //                           </label>
// //                         ))}
// //                       </div>
// //                       <FieldError message={errors.govEmployee} />

// //                       {formData.govEmployee === 'Yes' && (
// //                         <div className="space-y-4 pt-2">
// //                           <div>
// //                             <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Experience<RequiredMark /></label>
// //                             <input
// //                               type="text"
// //                               name="experience"
// //                               value={formData.experience}
// //                               onChange={handleExperienceChange}
// //                               className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                               placeholder="Enter years of experience"
// //                               maxLength={2}
// //                               inputMode="numeric"
// //                             />
// //                             <FieldError message={errors.experience} />
// //                           </div>

// //                           <div>
// //                             <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Department<RequiredMark /></label>
// //                             <input
// //                               type="text"
// //                               name="department"
// //                               value={formData.department}
// //                               onChange={handleDepartmentChange}
// //                               className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                               placeholder="Enter your department"
// //                             />
// //                             <FieldError message={errors.department} />
// //                           </div>
// //                         </div>
// //                       )}
// //                     </div>
// //                   </div>

// //                   {/* Right Column */}
// //                   <div className="space-y-8">
// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Name of Candidate<RequiredMark /></label>
// //                       <div className="relative">
// //                         <input
// //                           type="text"
// //                           name="name"
// //                           value={formData.name}
// //                           onChange={handleNameChange}
// //                           maxLength={50}
// //                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                           placeholder="Enter your full name"
// //                         />
// //                       </div>
// //                       <FieldError message={errors.name} />
// //                     </div>

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Date of Birth<RequiredMark /></label>
// //                       <div className="grid grid-cols-3 gap-3">
// //                         {[
// //                           { label: 'Day', field: 'dobDay' as const, options: days.slice(0, getMaxDaysInSelectedMonth()) },
// //                           { label: 'Month', field: 'dobMonth' as const, options: months },
// //                           { label: 'Year', field: 'dobYear' as const, options: years },
// //                         ].map((item) => (
// //                           <div key={item.field} className="relative">
// //                             <select
// //                               name={item.field}
// //                               value={formData[item.field]}
// //                               onChange={handleInputChange}
// //                               className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none text-on-surface-variant"
// //                             >
// //                               <option value="">{item.label}</option>
// //                               {item.options.map((opt) => (
// //                                 <option key={opt} value={opt}>
// //                                   {opt}
// //                                 </option>
// //                               ))}
// //                             </select>
// //                             <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-xs">expand_more</span>
// //                           </div>
// //                         ))}
// //                       </div>
// //                       <FieldError message={errors.dobDay || errors.dobMonth || errors.dobYear} />
// //                     </div>

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Mobile No.<RequiredMark /></label>
// //                       <input
// //                         type="tel"
// //                         name="mobile"
// //                         value={formData.mobile}
// //                         onChange={handleMobileChange}
// //                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                         placeholder="Enter your mobile number"
// //                         maxLength={10}
// //                         inputMode="numeric"
// //                       />
// //                       <FieldError message={errors.mobile} />
// //                       <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Please keep this mobile number active for receiving communications.]</p>
// //                     </div>

                    

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">E-mail Address<RequiredMark /></label>
// //                       <input
// //                         type="email"
// //                         name="email"
// //                         value={formData.email}
// //                         onChange={handleEmailChange}
// //                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                         placeholder="Enter your email address"
// //                       />
// //                       <FieldError message={errors.email} />
// //                       <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Please keep this Email ID active for the Recruitment process — your OTP is sent here]</p>
// //                     </div>

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Select District<RequiredMark /></label>
// //                       <div className="relative">
// //                         <select
// //                           name="district"
// //                           value={formData.district}
// //                           onChange={handleInputChange}
// //                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none"
// //                           disabled={loading.districts}
// //                         >
// //                           <option value="" disabled hidden>
// //                             {loading.districts ? 'Loading...' : 'Please Select'}
// //                           </option>
// //                           {districts.map((district) => (
// //                             <option key={district.districtId} value={district.districtName}>
// //                               {district.districtName}
// //                             </option>
// //                           ))}
// //                         </select>
// //                         <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
// //                       </div>
// //                       {error.districts && (
// //                         <p className="text-error font-label-sm text-[12px] mt-1">{error.districts}</p>
// //                       )}
// //                       <FieldError message={errors.district} />
// //                       <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Select your district of residence]</p>
// //                     </div>

// //                     <div>
// //                       <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Captcha<RequiredMark /></label>
// //                       <div className="flex flex-col md:flex-row gap-4 items-center">
// //                         <div className="bg-surface-container rounded-lg py-2.5 px-3 border border-outline-variant flex items-center gap-2 w-full md:w-auto">
                          
// //                           {/* Updated CAPTCHA Display Box */}
// //                           <div 
// //                             className="px-1 py-1 bg-white flex items-center justify-center select-none border border-outline-variant/30 overflow-hidden" 
// //                             style={{ minWidth: '120px', minHeight: '40px' }}
// //                           >
// //                             {captchaLoading ? (
// //                               <span className="text-sm text-outline animate-pulse">Loading...</span>
// //                             ) : (
// //                               <div 
// //                                 dangerouslySetInnerHTML={{ __html: captchaSvg }} 
// //                                 className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full" 
// //                               />
// //                             )}
// //                           </div>

// //                           <button
// //                             type="button"
// //                             onClick={fetchCaptcha}
// //                             disabled={captchaLoading}
// //                             className="material-symbols-outlined shrink-0 text-[#0076b6] hover:rotate-180 transition-all duration-300 text-xl leading-none disabled:opacity-50"
// //                           >
// //                             refresh
// //                           </button>
// //                         </div>
// //                         <div className="relative w-full">
// //                           <input
// //                             type="text"
// //                             name="captchaInput"
// //                             value={formData.captchaInput}
// //                             onChange={handleInputChange}
// //                             disabled={isValidatingCaptcha}
// //                             className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
// //                             placeholder="Enter security code"
// //                           />
// //                         </div>
// //                       </div>
// //                       <FieldError message={errors.captchaInput} />
// //                     </div>
// //                   </div>
// //                 </div>

// //             <div className="flex flex-col items-center justify-center pt-2 border-t border-outline-variant/30">
// //   <button
// //     type="submit"
// //     disabled={isSubmitting || isValidatingCaptcha}
// //     className="min-w-[260px] bg-[#0076b6] text-white px-12 py-4 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl hover:bg-[#005f92] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
// //   >
// //     {isSubmitting || isValidatingCaptcha ? 'Registering...' : 'Proceed to Application'}
// //   </button>
// //   <p className="mt-6 text-on-surface-variant font-label-sm text-[12px] font-medium">
// //     Already registered? <Link to="/login" className="text-[#0076b6] font-bold hover:underline">Login here</Link>
// //   </p>
// // </div>
// //               </>
// //             )}

// //           </form>
// //         </div>
// //       </main>

// //       {/* ======================================================== */}
// //       {/* Cognito OTP verification modal (shown after Step 1 submit) */}
// //       {/* ======================================================== */}
// //       {showOtpModal && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
// //             <div className="text-center space-y-2">
// //               <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
// //                 <span className="material-symbols-outlined text-2xl">mark_email_read</span>
// //               </div>
// //               <h3 className="text-xl font-bold text-on-surface">Verify your email</h3>
// //               <p className="text-on-surface-variant text-sm">
// //                 Enter the 6-digit code sent to <span className="font-semibold">{formData.email}</span>
// //               </p>
// //             </div>

// //             <div className="space-y-2">
// //               <input
// //                 type="text"
// //                 inputMode="numeric"
// //                 maxLength={6}
// //                 value={otpValue}
// //                 onChange={(e) => {
// //                   setOtpValue(e.target.value.replace(/\D/g, ''));
// //                   setOtpError(undefined);
// //                 }}
// //                 className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
// //                 placeholder="------"
// //               />
// //               <FieldError message={otpError} />
              
// //               {/* Added 3-Minute Countdown Timer Here */}
// //               <div className="text-center mt-2">
// //                 {otpTimer > 0 ? (
// //                   <p className="text-sm font-medium text-on-surface-variant">
// //                     Code expires in <span className="text-error font-bold">{formatTime(otpTimer)}</span>
// //                   </p>
// //                 ) : (
// //                   <p className="text-sm font-medium text-error font-bold">
// //                     Code expired. Please resend.
// //                   </p>
// //                 )}
// //               </div>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={handleVerifyOtp}
// //               disabled={isVerifyingOtp || otpTimer <= 0}
// //               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
// //             >
// //               {isVerifyingOtp ? 'Verifying...' : 'Verify & Continue'}
// //             </button>

// //             <div className="flex items-center justify-between text-sm">
// //               <button
// //                 type="button"
// //                 onClick={handleResendOtp}
// //                 disabled={isResendingOtp || resendCooldown > 0}
// //                 className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
// //               >
// //                 {resendCooldown > 0
// //                   ? `Resend code in ${resendCooldown}s`
// //                   : isResendingOtp
// //                   ? 'Resending...'
// //                   : 'Resend code'}
// //               </button>
// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   setShowOtpModal(false);
// //                   setOtpValue('');
// //                   setOtpError(undefined);
// //                 }}
// //                 className="text-on-surface-variant hover:underline"
// //               >
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* ======================================================== */}
// //       {/* Disclaimer Modal (shown after OTP verification)          */}
// //       {/* ======================================================== */}
// //       {showDisclaimerModal && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
// //             <div className="text-center space-y-2">
// //               <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
// //                 <span className="material-symbols-outlined text-2xl">warning</span>
// //               </div>
// //               <h3 className="text-xl font-bold text-on-surface">Important Disclaimer</h3>
// //               <p className="text-on-surface-variant text-sm">
// //                 You cannot change your information again once declared on the Registration page. Please ensure all details are correct.
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={handleDisclaimerAccept}
// //               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
// //             >
// //               I Understand & Continue
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       {/* ======================================================== */}
// //       {/* Set-password modal (shown right after Disclaimer accept) */}
// //       {/* ======================================================== */}
// //       {showSetPasswordModal && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-5">
// //             <div className="text-center space-y-2">
// //               <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
// //                 <span className="material-symbols-outlined text-2xl">lock_reset</span>
// //               </div>
// //               <h3 className="text-xl font-bold text-on-surface">Set your password</h3>
// //               <p className="text-on-surface-variant text-sm">
// //                 Enter the 6-digit code sent to <span className="font-semibold">{formData.email}</span> and choose the password you'll use to log in.
// //               </p>
// //             </div>

// //             <div className="space-y-2">
// //               <label className="block font-label-md text-[13px] font-semibold text-on-surface-variant">
// //                 Verification Code<RequiredMark />
// //               </label>
// //               <input
// //                 type="text"
// //                 inputMode="numeric"
// //                 maxLength={6}
// //                 value={setPasswordForm.code}
// //                 onChange={(e) => handleSetPasswordFieldChange('code', e.target.value.replace(/\D/g, ''))}
// //                 className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
// //                 placeholder="------"
// //               />
// //               <FieldError message={setPasswordErrors.code} />
// //             </div>

// //             <div className="space-y-2">
// //               <label className="block font-label-md text-[13px] font-semibold text-on-surface-variant">
// //                 New Password<RequiredMark />
// //               </label>
// //               <div className="relative">
// //                 <input
// //                   type={showNewPassword ? 'text' : 'password'}
// //                   value={setPasswordForm.newPassword}
// //                   onChange={(e) => handleSetPasswordFieldChange('newPassword', e.target.value)}
// //                   className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
// //                   placeholder="At least 8 characters"
// //                   autoComplete="new-password"
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowNewPassword((v) => !v)}
// //                   className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg"
// //                   aria-label={showNewPassword ? 'Hide password' : 'Show password'}
// //                 >
// //                   {showNewPassword ? 'visibility_off' : 'visibility'}
// //                 </button>
// //               </div>
// //               <FieldError message={setPasswordErrors.newPassword} />
// //               <p className="text-on-surface-variant/70 font-label-sm text-[12px]">
// //                 Must include an uppercase letter, a lowercase letter, a number, and a special character.
// //               </p>
// //             </div>

// //             <div className="space-y-2">
// //               <label className="block font-label-md text-[13px] font-semibold text-on-surface-variant">
// //                 Confirm New Password<RequiredMark />
// //               </label>
// //               <div className="relative">
// //                 <input
// //                   type={showConfirmNewPassword ? 'text' : 'password'}
// //                   value={setPasswordForm.confirmNewPassword}
// //                   onChange={(e) => handleSetPasswordFieldChange('confirmNewPassword', e.target.value)}
// //                   onPaste={blockPaste}
// //                   className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
// //                   placeholder="Re-enter your new password"
// //                   autoComplete="new-password"
// //                 />
// //                 <button
// //                   type="button"
// //                   onClick={() => setShowConfirmNewPassword((v) => !v)}
// //                   className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg"
// //                   aria-label={showConfirmNewPassword ? 'Hide password' : 'Show password'}
// //                 >
// //                   {showConfirmNewPassword ? 'visibility_off' : 'visibility'}
// //                 </button>
// //               </div>
// //               <FieldError message={setPasswordErrors.confirmNewPassword} />
// //             </div>

// //             <button
// //               type="button"
// //               onClick={handleSetPasswordSubmit}
// //               disabled={isSettingPassword}
// //               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
// //             >
// //               {isSettingPassword ? 'Saving...' : 'Set Password & Continue'}
// //             </button>

// //             <div className="flex items-center justify-center text-sm">
// //               <button
// //                 type="button"
// //                 onClick={handleResendSetPasswordCode}
// //                 disabled={isResendingSetPasswordCode || setPasswordResendCooldown > 0}
// //                 className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
// //               >
// //                 {setPasswordResendCooldown > 0
// //                   ? `Resend code in ${setPasswordResendCooldown}s`
// //                   : isResendingSetPasswordCode
// //                   ? 'Resending...'
// //                   : 'Resend code'}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* ======================================================== */}
// //       {/* Success Modal (shown after completion instead of redirect) */}
// //       {/* ======================================================== */}
// //       {showSuccessModal && (
// //         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
// //           <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center space-y-6">
// //             <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
// //               <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
// //             </div>
// //             <h3 className="text-2xl font-bold text-on-surface">{successMessage.title}</h3>
// //             <p className="text-on-surface-variant text-[15px]">
// //               {successMessage.body}
// //             </p>
// //             <button
// //               type="button"
// //               onClick={() => setShowSuccessModal(false)}
// //               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
// //             >
// //               Close
// //             </button>
// //           </div>
// //         </div>
// //       )}
      
// //     </div>
// //   );
// // }



// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { getDistricts, getCategories, getPosts, getDisabilities, fetchCaptchaApi, validateCaptchaApi } from '../api/registrationApi'; // Adjust import path as needed
// import { 
//   sendOtp, 
//   verifyOtp, 
//   resendOtp, 
//   login, 
//   logout, 
//   sendPhoneVerificationCode, 
//   confirmPhoneVerificationCode 
// } from '../auth/cognito'; // Adjust import path as needed
// import {
//   registrationSchema,
//   otpSchema,
//   flattenZodErrors,
//   days,
//   months,
//   years,
//   EMAIL_REGEX,
//   MOBILE_REGEX,
// } from '../schemas/registrationSchema'; // Adjust import path as needed

// interface RegistrationFormData {
//   postName: string;
//   name: string;
//   citizen: string;
//   dialect: string;
//   residencyConfirmed: boolean;
//   gender: string;
//   maritalStatus: string;
//   reservationCategory: string;
//   ph: string;
//   disabilityType: string;
//   disability40Percent: string;
//   dobDay: string;
//   dobMonth: string;
//   dobYear: string;
//   mobile: string;
//   email: string;
//   district: string;
//   captchaInput: string;
//   govEmployee: string;
//   experience: string;
//   department: string;
//   password?: string;
//   confirmPassword?: string;
// }

// type RegistrationFormErrors = Partial<Record<keyof RegistrationFormData, string>>;

// interface District {
//   districtId: number;
//   stateId: number;
//   districtName: string;
//   isActive: boolean;
// }

// interface Category {
//   value: number;
//   label: string;
//   subCategories: any[];
// }

// interface Post {
//   postId: number;
//   postName: string;
//   isActive: boolean;
// }

// interface Disability {
//   disabilityId: number;
//   disabilityName: string;
//   isActive: boolean;
// }

// const initialFormData: RegistrationFormData = {
//   postName: '',
//   name: '',
//   citizen: 'Yes',
//   dialect: '',
//   residencyConfirmed: false,
//   gender: '',
//   maritalStatus: '',
//   reservationCategory: '',
//   ph: '',
//   disabilityType: '',
//   disability40Percent: '',
//   dobDay: '',
//   dobMonth: '',
//   dobYear: '',
//   mobile: '',
//   email: '',
//   district: '',
//   captchaInput: '',
//   govEmployee: '',
//   experience: '',
//   department: '',
//   password: '',
//   confirmPassword: ''
// };

// const FieldError = ({ message }: { message?: string }) =>
//   message ? <p className="text-error font-label-sm text-[12px] mt-1">{message}</p> : null;

// const RequiredMark = () => (
//   <span className="text-error" aria-hidden="true"> *</span>
// );

// export default function RegistrationForm() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
//   const [errors, setErrors] = useState<RegistrationFormErrors>({});
  
//   // Track if the account was successfully created via Email Verification
//   const [isAccountCreated, setIsAccountCreated] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
  
//   // ---- CAPTCHA State ----
//   const [captchaId, setCaptchaId] = useState<string>('');
//   const [captchaSvg, setCaptchaSvg] = useState<string>('');
//   const [captchaLoading, setCaptchaLoading] = useState<boolean>(false);
//   const [isValidatingCaptcha, setIsValidatingCaptcha] = useState<boolean>(false);

//   // State for API data
//   const [districts, setDistricts] = useState<District[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [disabilities, setDisabilities] = useState<Disability[]>([]);
//   const [loading, setLoading] = useState({
//     districts: false,
//     categories: false,
//     posts: false,
//     disabilities: false
//   });
//   const [error, setError] = useState({
//     districts: '',
//     categories: '',
//     posts: '',
//     disabilities: ''
//   });

//   // ---- Cognito OTP verification state (Email) ----
//   const [showOtpModal, setShowOtpModal] = useState(false);
//   const [otpValue, setOtpValue] = useState('');
//   const [otpError, setOtpError] = useState<string | undefined>(undefined);
//   const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
//   const [isResendingOtp, setIsResendingOtp] = useState(false);
//   const [resendCooldown, setResendCooldown] = useState(0);
//   const [emailOtpTimer, setEmailOtpTimer] = useState(600); // 10 minutes

//   // ---- Disclaimer Modal state ----
//   const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

//   // ---- Mobile OTP verification state ----
//   const [showMobileOtpModal, setShowMobileOtpModal] = useState(false);
//   const [mobileOtpValue, setMobileOtpValue] = useState('');
//   const [mobileOtpError, setMobileOtpError] = useState<string | undefined>(undefined);
//   const [isVerifyingMobileOtp, setIsVerifyingMobileOtp] = useState(false);
//   const [isStartingPhoneVerification, setIsStartingPhoneVerification] = useState(false);
//   const [isResendingMobileOtp, setIsResendingMobileOtp] = useState(false);
//   const [mobileResendCooldown, setMobileResendCooldown] = useState(0);
//   const [mobileOtpTimer, setMobileOtpTimer] = useState(600); // 10 minutes

//   // Password visibility
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

//   // ---- Success Modal State ----
//   const [showSuccessModal, setShowSuccessModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState({ title: '', body: '' });

//   // Formatting Helper for 10-Min Timer
//   const formatTime = (seconds: number) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, '0');
//     const s = (seconds % 60).toString().padStart(2, '0');
//     return `${m}:${s}`;
//   };

//   // Backend CAPTCHA Fetch
//   const fetchCaptcha = async () => {
//     try {
//       setCaptchaLoading(true);
//       const response = await fetchCaptchaApi();
//       const data = response.data;

//       if (response.status !== 200 || !data.success) {
//         throw new Error(data.message || "Failed to load CAPTCHA");
//       }

//       setCaptchaId(data.captchaId);
//       setCaptchaSvg(data.captchaSvg);
//       setFormData((prev) => ({ ...prev, captchaInput: "" }));
//       setErrors((prev) => ({ ...prev, captchaInput: undefined }));
//     } catch (err: any) {
//       console.error("CAPTCHA error:", err);
//       const msg = err?.response?.data?.message || err?.message || "Failed to load CAPTCHA. Please refresh.";
//       setErrors((prev) => ({ ...prev, captchaInput: msg }));
//       toast.error(msg);
//     } finally {
//       setCaptchaLoading(false);
//     }
//   };

//   const fetchDisabilities = async () => {
//     if (disabilities.length > 0) return;

//     setLoading(prev => ({ ...prev, disabilities: true }));
//     try {
//       const disabilitiesData = await getDisabilities();
//       const rawList = Array.isArray(disabilitiesData?.data?.disabilities)
//         ? disabilitiesData.data.disabilities
//         : Array.isArray(disabilitiesData?.data)
//         ? disabilitiesData.data
//         : Array.isArray(disabilitiesData)
//         ? disabilitiesData
//         : [];
//       if (rawList.length > 0 || disabilitiesData?.success) {
//         setDisabilities(rawList);
//         setError(prev => ({ ...prev, disabilities: '' }));
//       } else {
//         setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
//       }
//     } catch (err) {
//       setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
//       console.error('Error fetching disabilities:', err);
//     } finally {
//       setLoading(prev => ({ ...prev, disabilities: false }));
//     }
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(prev => ({ ...prev, districts: true }));
//       try {
//         const districtsData = await getDistricts();
//         if (districtsData.success) {
//           setDistricts(districtsData.data);
//           setError(prev => ({ ...prev, districts: '' }));
//         } else {
//           setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
//         }
//       } catch (err) {
//         setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
//       } finally {
//         setLoading(prev => ({ ...prev, districts: false }));
//       }

//       setLoading(prev => ({ ...prev, categories: true }));
//       try {
//         const categoriesData = await getCategories();
//         if (categoriesData.success) {
//           setCategories(categoriesData.data);
//           setError(prev => ({ ...prev, categories: '' }));
//         } else {
//           setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
//         }
//       } catch (err) {
//         setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
//       } finally {
//         setLoading(prev => ({ ...prev, categories: false }));
//       }

//       setLoading(prev => ({ ...prev, posts: true }));
//       try {
//         const postsData = await getPosts();
//         const rawList = Array.isArray(postsData?.data?.posts)
//           ? postsData.data.posts
//           : Array.isArray(postsData?.data)
//           ? postsData.data
//           : Array.isArray(postsData)
//           ? postsData
//           : [];
//         if (rawList.length > 0 || postsData?.success) {
//           setPosts(rawList);
//           const firstPostName = rawList[0]?.postName ?? rawList[0]?.name ?? rawList[0]?.title ?? rawList[0]?.post_name ?? '';
//           setFormData(prev => ({ ...prev, postName: firstPostName }));
//           setError(prev => ({ ...prev, posts: '' }));
//         } else {
//           setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
//         }
//       } catch (err) {
//         setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
//       } finally {
//         setLoading(prev => ({ ...prev, posts: false }));
//       }
      
//       await fetchCaptcha();
//     };

//     fetchData();
//   }, []);

//   // Cooldown timers for Resend Buttons
//   useEffect(() => {
//     if (resendCooldown <= 0) return;
//     const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
//     return () => clearInterval(timer);
//   }, [resendCooldown]);

//   useEffect(() => {
//     if (mobileResendCooldown <= 0) return;
//     const timer = setInterval(() => setMobileResendCooldown((c) => c - 1), 1000);
//     return () => clearInterval(timer);
//   }, [mobileResendCooldown]);

//   // Expiry Countdown timers for Modals (10 minutes)
//   useEffect(() => {
//     if (!showOtpModal || emailOtpTimer <= 0) return;
//     const timer = setInterval(() => setEmailOtpTimer((c) => c - 1), 1000);
//     return () => clearInterval(timer);
//   }, [showOtpModal, emailOtpTimer]);

//   useEffect(() => {
//     if (!showMobileOtpModal || mobileOtpTimer <= 0) return;
//     const timer = setInterval(() => setMobileOtpTimer((c) => c - 1), 1000);
//     return () => clearInterval(timer);
//   }, [showMobileOtpModal, mobileOtpTimer]);

  
  
//   const getMaxDaysInSelectedMonth = () => {
//     const { dobMonth, dobYear } = formData;
//     if (!dobMonth) return 31;
    
//     const isNumericMonth = !isNaN(Number(dobMonth));
//     const monthIndex = isNumericMonth
//       ? parseInt(dobMonth, 10) - 1
//       : new Date(`${dobMonth} 1, 2000`).getMonth();
    
//     const year = dobYear ? parseInt(dobYear, 10) : 2024;
//     return new Date(year, monthIndex + 1, 0).getDate();
//   };

//   useEffect(() => {
//     const maxDays = getMaxDaysInSelectedMonth();
//     if (formData.dobDay && parseInt(formData.dobDay, 10) > maxDays) {
//       setFormData((prev) => ({ ...prev, dobDay: '' }));
//     }
//   }, [formData.dobMonth, formData.dobYear]);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: undefined }));
//   };

//   const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: checked }));
//     setErrors((prev) => ({ ...prev, [name]: undefined }));
//   };

//   // const handlePhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   //   const { value } = e.target;
//   //   setFormData((prev) => ({
//   //     ...prev,
//   //     ph: value,
//   //     disabilityType: value === 'Yes' ? prev.disabilityType : '',
//   //     disability40Percent: value === 'Yes' ? prev.disability40Percent : '',
//   //   }));
//   //   setErrors((prev) => ({
//   //     ...prev,
//   //     ph: undefined,
//   //     disabilityType: undefined,
//   //     disability40Percent: undefined,
//   //   }));

//   //   if (value === 'Yes') {
//   //     fetchDisabilities();
//   //   }
//   // };

//   // 1. Resets sub-fields whenever PH toggle changes
// const handlePhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const { value } = e.target;

//   setFormData((prev) => ({
//     ...prev,
//     ph: value,
//     disability40Percent: '', // Always reset when switching PH status
//     disabilityType: '',
//   }));

//   setErrors((prev) => ({
//     ...prev,
//     ph: undefined,
//     disabilityType: undefined,
//     disability40Percent: undefined,
//   }));

//   if (value === 'Yes') {
//     fetchDisabilities();
//   }
// };

// // 2. Automatically sets PH = 'No' if 40% disability = 'No'
// const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const { value } = e.target;

//   setFormData((prev) => ({
//     ...prev,
//     disability40Percent: value,
//     ph: value === 'No' ? 'No' : prev.ph,
//     disabilityType: value === 'Yes' ? prev.disabilityType : '',
//   }));

//   setErrors((prev) => ({
//     ...prev,
//     disability40Percent: undefined,
//     disabilityType: undefined,
//     ...(value === 'No' ? { ph: undefined } : {}),
//   }));
// };

//   const handleGovEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       govEmployee: value,
//       experience: value === 'Yes' ? prev.experience : '',
//       department: value === 'Yes' ? prev.department : '',
//     }));
//     setErrors((prev) => ({
//       ...prev,
//       govEmployee: undefined,
//       experience: undefined,
//       department: undefined,
//     }));
//   };

//   const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/\D/g, '').slice(0, 2);
//     setFormData((prev) => ({ ...prev, experience: value }));
//     setErrors((prev) => ({ ...prev, experience: undefined }));
//   };

//   const handleDepartmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
//     setFormData((prev) => ({ ...prev, department: value }));
//     setErrors((prev) => ({ ...prev, department: undefined }));
//   };

//   const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
//     setFormData((prev) => ({ ...prev, name: value }));
//     setErrors((prev) => ({ ...prev, name: undefined }));
//   };

//   const getMobileHint = (value: string): string | undefined => {
//     if (!value) return undefined;
//     if (value.startsWith('0')) {
//       return "Do not prefix '0'  before the mobile no.";
//     }
//     if (!MOBILE_REGEX.test(value)) {
//       return 'Enter a valid 10-digit mobile number starting with 6-9.';
//     }
//     return undefined;
//   };

//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.replace(/\D/g, '').slice(0, 10);
//     setFormData((prev) => ({ ...prev, mobile: value }));
//     setErrors((prev) => ({
//       ...prev,
//       mobile: getMobileHint(value),
//     }));
//   };

//   const getEmailHint = (value: string): string | undefined => {
//     if (!value) return undefined;
//     if (!EMAIL_REGEX.test(value.trim())) {
//       return 'Enter a valid email address.';
//     }
//     return undefined;
//   };

//   // const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   //   const { value } = e.target;
//   //   setFormData((prev) => ({
//   //     ...prev,
//   //     disability40Percent: value,
//   //     // Clear the disability type if they switch 40% to 'No'
//   //     disabilityType: value === 'Yes' ? prev.disabilityType : '', 
//   //   }));
//   //   setErrors((prev) => ({
//   //     ...prev,
//   //     disability40Percent: undefined,
//   //     disabilityType: undefined,
//   //   }));
//   // };

//   // const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   //   const { value } = e.target;
    
//   //   setFormData((prev) => ({
//   //     ...prev,
//   //     disability40Percent: value,
//   //     // NEW: Automatically set PH to 'No' if 40% disability is 'No'
//   //     ph: value === 'No' ? 'No' : prev.ph,
//   //     // Clear the disability type if they switch 40% to 'No'
//   //     disabilityType: value === 'Yes' ? prev.disabilityType : '', 
//   //   }));
    
//   //   setErrors((prev) => {
//   //     const newErrors = {
//   //       ...prev,
//   //       disability40Percent: undefined,
//   //       disabilityType: undefined,
//   //     };
//   //     // NEW: Clear the PH error if we automatically updated it
//   //     if (value === 'No') {
//   //       newErrors.ph = undefined;
//   //     }
//   //     return newErrors;
//   //   });
//   // };

//   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setFormData((prev) => ({ ...prev, email: value }));
//     setErrors((prev) => ({
//       ...prev,
//       email: getEmailHint(value),
//     }));
//   };

//   const blockPaste = (e: React.ClipboardEvent<HTMLInputElement>) => e.preventDefault();

//   const validateCaptcha = async (): Promise<boolean> => {
//     if (!captchaId) {
//       const msg = "Please refresh CAPTCHA";
//       setErrors((prev) => ({ ...prev, captchaInput: msg }));
//       toast.warn(msg);
//       return false;
//     }

//     if (!formData.captchaInput.trim()) {
//       const msg = "Please enter CAPTCHA";
//       setErrors((prev) => ({ ...prev, captchaInput: msg }));
//       toast.warn(msg);
//       return false;
//     }

//     try {
//       setIsValidatingCaptcha(true);
//       const response = await validateCaptchaApi(captchaId, formData.captchaInput.trim());
//       const data = response.data;

//       if (response.status !== 200 || !data.success) {
//         const msg = data.message || "Invalid CAPTCHA. Please try again.";
//         setErrors((prev) => ({ ...prev, captchaInput: msg }));
//         toast.error(msg);
//         await fetchCaptcha();
//         return false;
//       }

//       return true;
//     } catch (err: any) {
//       console.error("CAPTCHA validation error:", err);
//       const msg = err?.response?.data?.message || err?.message || "Failed to validate CAPTCHA";
//       setErrors((prev) => ({ ...prev, captchaInput: msg }));
//       toast.error(msg);
//       await fetchCaptcha();
//       return false;
//     } finally {
//       setIsValidatingCaptcha(false);
//     }
//   };

//   // -------------------------------------------------------------
//   // FORM SUBMISSION (Triggered by "Verify Email & Register")
//   // -------------------------------------------------------------
//   const handleEmailVerifySubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();

//     if (isAccountCreated) return;
    
//     const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
//     if (!formData.password || !pwdRegex.test(formData.password)) {
//       setErrors((prev) => ({ ...prev, password: "Must be at least 8 chars with an uppercase, lowercase, number, and special char." }));
//       toast.error('Invalid password format.');
//       return;
//     }
//     if (formData.password !== formData.confirmPassword) {
//       setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match." }));
//       toast.error('Passwords do not match.');
//       return;
//     }

    
    

//     const result = registrationSchema.safeParse(formData);

//     if (!result.success) {
//       setErrors(flattenZodErrors(result.error));
//       toast.error('Please fix the highlighted fields before continuing.');
//       return;
//     }

//     const isCaptchaValid = await validateCaptcha();
//     if (!isCaptchaValid) return; 

//     setErrors({});
//     setIsSubmitting(true);
//     try {
//       await sendOtp(result.data, formData.password);
//       toast.success('OTP sent! Please check your email to verify your account.');
//       setOtpValue('');
//       setOtpError(undefined);
//       setEmailOtpTimer(600); // Start the 10 min timer
//       setShowOtpModal(true);
//     } catch (err) {
//       const message = err instanceof Error ? err.message : 'Something went wrong while registering. Please try again.';
//       toast.error(message);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     const result = otpSchema.safeParse({ otp: otpValue });
//     if (!result.success) {
//       setOtpError(result.error.issues[0]?.message ?? 'Enter a valid code');
//       return;
//     }

//     setIsVerifyingOtp(true);
//     try {
//       await verifyOtp(formData.email, result.data.otp);
//       toast.success('Email verified successfully!');
//       setShowOtpModal(false);
//       setOtpValue('');
//       setOtpError(undefined);

//       // Show disclaimer modal
//       setShowDisclaimerModal(true);
//     } catch (err) {
//       const message = err instanceof Error ? err.message : 'Invalid or expired code. Please try again.';
//       setOtpError(message);
//       toast.error(message);
//     } finally {
//       setIsVerifyingOtp(false);
//     }
//   };

//   const handleDisclaimerAccept = async () => {
//     setShowDisclaimerModal(false);

//     try {
//       // Login to finalize session & create account
//       await login(formData.email, formData.password!);
//       setIsAccountCreated(true);
//       toast.success('Registration successful! You may now verify your mobile number.');
//     } catch (err) {
//       logout();
//       setSuccessMessage({
//         title: 'Registration Successful!',
//         body: 'Your account has been created successfully. You can now log in.'
//       });
//       setShowSuccessModal(true);
//     }
//   };

//   const handleResendOtp = async () => {
//     if (resendCooldown > 0) return;
//     setIsResendingOtp(true);
//     try {
//       await resendOtp(formData.email);
//       toast.success('A new verification code has been sent to your email.');
//       setResendCooldown(30);
//       setEmailOtpTimer(600); // Reset 10 min timer
//     } catch (err) {
//       const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
//       toast.error(message);
//     } finally {
//       setIsResendingOtp(false);
//     }
//   };

//   /* ---------------- Mobile OTP verification modal handlers ---------------- */

//   const handleStartPhoneVerification = async () => {
//     setIsStartingPhoneVerification(true);
//     try {
//       await sendPhoneVerificationCode();
//       setMobileOtpTimer(600); // Start 10 min timer
//       setShowMobileOtpModal(true);
//       toast.success('A verification code has been sent to your mobile.');
//       setMobileResendCooldown(30);
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to send mobile OTP.');
//     } finally {
//       setIsStartingPhoneVerification(false);
//     }
//   };

//   const handleVerifyMobileOtp = async () => {
//     if (mobileOtpValue.length !== 6) {
//       setMobileOtpError('Enter a valid 6-digit code');
//       return;
//     }

//     setIsVerifyingMobileOtp(true);
//     try {
//       await confirmPhoneVerificationCode(mobileOtpValue);
//       toast.success('Mobile verified successfully!');
//       setShowMobileOtpModal(false);
//       setMobileOtpValue('');
//       setMobileOtpError(undefined);
      
//       logout();

//       setSuccessMessage({
//         title: 'Registration Complete!',
//         body: 'Your account has been created and mobile verified successfully. You can now log in.'
//       });
//       setShowSuccessModal(true);
//     } catch (err) {
//       const message = err instanceof Error ? err.message : 'Invalid code. Please try again.';
//       setMobileOtpError(message);
//       toast.error(message);
//     } finally {
//       setIsVerifyingMobileOtp(false);
//     }
//   };

//   const handleSkipMobileOtp = () => {
//     setShowMobileOtpModal(false);
//     logout();
    
//     setSuccessMessage({
//       title: 'Registration Successful!',
//       body: 'Your account has been created successfully. You can verify your mobile number later. You can now log in.'
//     });
//     setShowSuccessModal(true);
//   };

//   const handleDialectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { value } = e.target;
    
//     // Update the form data with the selected value
//     setFormData((prev) => ({ ...prev, dialect: value }));

//     // Apply the eligibility validation
//     if (value === 'No') {
//       const msg = "You are not eligible for registration if you do not speak Manipuri or a tribal dialect.";
//       setErrors((prev) => ({ ...prev, dialect: msg }));
//       toast.error(msg);
//     } else {
//       // Clear the error if they choose 'Yes'
//       setErrors((prev) => ({ ...prev, dialect: undefined }));
//     }
//   };

//   const handleResendMobileOtp = async () => {
//     if (mobileResendCooldown > 0) return;
//     setIsResendingMobileOtp(true);
//     try {
//       await sendPhoneVerificationCode();
//       toast.success('A new verification code has been sent to your mobile.');
//       setMobileResendCooldown(30);
//       setMobileOtpTimer(600); // Reset 10 min timer
//     } catch (err) {
//       const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
//       toast.error(message);
//     } finally {
//       setIsResendingMobileOtp(false);
//     }
//   };

//   return (
//     <div className="bg-background min-h-screen font-body-md text-on-surface">

//       <ToastContainer position="top-right" autoClose={4000} newestOnTop pauseOnHover />

//       {/* 2. Hero Section */}
//       <header className="pt-24 pb-40 bg-[#0076b6] relative overflow-hidden flex flex-col items-center justify-center">
//         <div className="relative z-10 text-center">
//           <h1 className="text-3xl md:text-4xl font-bold font-poppins tracking-tight text-white mb-2">
//             Registration
//           </h1>
//         </div>
//       </header>

//       {/* 3. Main Form Island */}
//       <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-32 pb-24 relative z-20">
//         <div className="bg-white shadow-island rounded-[16px] p-6 sm:p-10 transition-transform duration-300 hover:shadow-xl">
//           <form onSubmit={(e) => e.preventDefault()} noValidate>
            
//             <div className="space-y-8">
              
//               {/* ======================================================== */}
//               {/* SECTION: PERSONAL DETAILS                                */}
//               {/* ======================================================== */}
//               <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
//                 <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">Personal Details</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                  
//                   {/* Field 1: Post Name */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Post Name<RequiredMark /></label>
//                     <div className="relative">
//                       <select
//                         name="postName"
//                         value={formData.postName}
//                         onChange={handleInputChange}
//                         className="w-full py-2.5 px-4 bg-gray-100 border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none cursor-not-allowed text-gray-500"
//                         disabled 
//                       >
//                         <option value="" hidden disabled>{loading.posts ? 'Loading...' : 'Please Select'}</option>
//                         {posts.map((post: any, idx: number) => {
//                           const label = post.postName ?? post.name ?? post.title ?? post.post_name ?? '';
//                           const key = post.postId ?? post.id ?? post.post_id ?? idx;
//                           return (
//                             <option key={key} value={label}>
//                               {label}
//                             </option>
//                           );
//                         })}
//                       </select>
//                       <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                     </div>
//                     {error.posts && (
//                       <p className="text-error font-label-sm text-[12px] mt-1">{error.posts}</p>
//                     )}
//                     <FieldError message={errors.postName} />
//                   </div>

//                   {/* Field 2: Name of Candidate */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Name of Candidate<RequiredMark /></label>
//                     <div className="relative">
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleNameChange}
//                         disabled={isAccountCreated}
//                         maxLength={50}
//                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                         placeholder="Enter your full name"
//                       />
//                     </div>
//                     <FieldError message={errors.name} />
//                   </div>

//                   {/* Field 3: Citizen */}
//                   <div>
//                     <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you a citizen of India?<RequiredMark /></p>
//                     <div className="flex gap-6 mt-3">
//                       {['Yes'].map((opt) => (
//                         <label key={opt} className="flex items-center gap-2 cursor-not-allowed group">
//                           <input
//                             type="radio"
//                             name="citizen"
//                             value={opt}
//                             checked={formData.citizen === opt}
//                             onChange={handleInputChange}
//                             disabled
//                             className="w-5 h-5 text-[#0076b6] border-outline disabled:opacity-60 disabled:cursor-not-allowed"
//                           />
//                           <span className="font-body-md text-gray-500">{opt}</span>
//                         </label>
//                       ))}
//                     </div>
//                     <FieldError message={errors.citizen} />
//                   </div>

//                   {/* Field 4: DOB */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Date of Birth<RequiredMark /></label>
//                     <div className="grid grid-cols-3 gap-3">
//                       {[
//                         { label: 'Day', field: 'dobDay' as const, options: days.slice(0, getMaxDaysInSelectedMonth()) },
//                         { label: 'Month', field: 'dobMonth' as const, options: months },
//                         { label: 'Year', field: 'dobYear' as const, options: years },
//                       ].map((item) => (
//                         <div key={item.field} className="relative">
//                           <select
//                             name={item.field}
//                             value={formData[item.field]}
//                             onChange={handleInputChange}
//                             disabled={isAccountCreated}
//                             className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none text-on-surface-variant disabled:bg-gray-100 disabled:cursor-not-allowed"
//                           >
//                             <option value="">{item.label}</option>
//                             {item.options.map((opt) => (
//                               <option key={opt} value={opt}>
//                                 {opt}
//                               </option>
//                             ))}
//                           </select>
//                           <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-xs">expand_more</span>
//                         </div>
//                       ))}
//                     </div>
//                     <FieldError message={errors.dobDay || errors.dobMonth || errors.dobYear} />
//                   </div>

//                   {/* Field 5: Dialect */}
//                   <div>
//                     <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Can you speak Manipuri or any tribal dialect of Manipur?<RequiredMark /></p>
//                     <div className="flex gap-6 mt-3">
//                       {['Yes', 'No'].map((opt) => (
//                         <label key={opt} className="flex items-center gap-2 cursor-pointer group">
//                           <input
//                             type="radio"
//                             name="dialect"
//                             value={opt}
//                             checked={formData.dialect === opt}
//                             // onChange={handleInputChange}
//                             onChange={handleDialectChange}
//                             disabled={isAccountCreated}
//                             className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
//                           />
//                           <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
//                         </label>
//                       ))}
//                     </div>
//                     <FieldError message={errors.dialect} />
//                   </div>

//                   {/* Field 6: Residency */}
//                   <div>
//                     <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">The candidate must be a permanent resident of Manipur.<RequiredMark /></p>
//                     <label className="flex items-center gap-3 cursor-pointer group mt-3">
//                       <input
//                         type="checkbox"
//                         name="residencyConfirmed"
//                         checked={formData.residencyConfirmed}
//                         onChange={handleCheckboxChange}
//                         disabled={isAccountCreated}
//                         className="w-5 h-5 text-[#0076b6] border-outline rounded focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
//                       />
//                       <span className="font-body-md text-on-surface group-hover:text-[#0076b6] transition-colors">I hereby confirm that I am a permanent resident of Manipur.</span>
//                     </label>
//                     <FieldError message={errors.residencyConfirmed} />
//                   </div>

//                   {/* Field 7: Gender */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Gender<RequiredMark /></label>
//                     <div className="relative">
//                       <select
//                         name="gender"
//                         value={formData.gender}
//                         onChange={handleInputChange}
//                         disabled={isAccountCreated}
//                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       >
//                         <option value="" disabled hidden>Please Select</option>
//                         <option value="male">Male</option>
//                         <option value="female">Female</option>
//                         <option value="other">Other</option>
//                       </select>
//                       <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                     </div>
//                     <FieldError message={errors.gender} />
//                   </div>

//                   {/* Field 8: Marital Status */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Marital Status<RequiredMark /></label>
//                     <div className="relative">
//                       <select
//                         name="maritalStatus"
//                         value={formData.maritalStatus}
//                         onChange={handleInputChange}
//                         disabled={isAccountCreated}
//                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       >
//                         <option value="" disabled hidden>Please Select</option>
//                         <option value="married">Married</option>
//                         <option value="unmarried">Unmarried</option>
//                         <option value="Divorced">Widow/Divorced women/women judicialy separated</option>
//                       </select>
//                       <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                     </div>
//                     <FieldError message={errors.maritalStatus} />
//                   </div>

//                   {/* Field 9: Reservation Category */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Reservation Category<RequiredMark /></label>
//                     <div className="relative">
//                       <select
//                         name="reservationCategory"
//                         value={formData.reservationCategory}
//                         onChange={handleInputChange}
//                         disabled={loading.categories || isAccountCreated}
//                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       >
//                         <option value="" disabled hidden>
//                           {loading.categories ? 'Loading...' : 'Please Select'}
//                         </option>
//                         {categories.map((category) => (
//                           <option key={category.value} value={category.label}>
//                             {category.label}
//                           </option>
//                         ))}
//                       </select>
//                       <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                     </div>
//                     {error.categories && (
//                       <p className="text-error font-label-sm text-[12px] mt-1">{error.categories}</p>
//                     )}
//                     <FieldError message={errors.reservationCategory} />
//                   </div>

//                   {/* Field 10: Select District */}
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Select District<RequiredMark /></label>
//                     <div className="relative">
//                       <select
//                         name="district"
//                         value={formData.district}
//                         onChange={handleInputChange}
//                         disabled={loading.districts || isAccountCreated}
//                         className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       >
//                         <option value="" disabled hidden>
//                           {loading.districts ? 'Loading...' : 'Please Select'}
//                         </option>
//                         {districts.map((district) => (
//                           <option key={district.districtId} value={district.districtName}>
//                             {district.districtName}
//                           </option>
//                         ))}
//                       </select>
//                       <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                     </div>
//                     {error.districts && (
//                       <p className="text-error font-label-sm text-[12px] mt-1">{error.districts}</p>
//                     )}
//                     <FieldError message={errors.district} />
//                     <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Select your district of residence]</p>
//                   </div>

//                   {/* Field 11: PH Toggle */}
//                   <div>
//                     <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Person with Disability(Pwd)<RequiredMark /></p>
//                     <div className="flex gap-6 mt-3">
//                       {['Yes', 'No'].map((opt) => (
//                         <label key={`ph-${opt}`} className="flex items-center gap-2 cursor-pointer group">
//                           <input
//                             type="radio"
//                             name="ph"
//                             value={opt}
//                             checked={formData.ph === opt}
//                             onChange={handlePhChange}
//                             disabled={isAccountCreated}
//                             className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
//                           />
//                           <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
//                         </label>
//                       ))}
//                     </div>
//                     {formData.ph === 'Yes' && (
//                       <p className="text-error font-label-sm text-[12px] italic mt-2">[Must have a minimum of 40% specified disability]</p>
//                     )}
//                     <FieldError message={errors.ph} />
//                   </div>

//                   {/* Field 12: Govt Employee Toggle */}
//                   <div>
//                     <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you State Government Employees?<RequiredMark /></p>
//                     <div className="flex gap-6 mt-3">
//                       {['Yes', 'No'].map((opt) => (
//                         <label key={`gov-${opt}`} className="flex items-center gap-2 cursor-pointer group">
//                           <input
//                             type="radio"
//                             name="govEmployee"
//                             value={opt}
//                             checked={formData.govEmployee === opt}
//                             onChange={handleGovEmployeeChange}
//                             disabled={isAccountCreated}
//                             className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
//                           />
//                           <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
//                         </label>
//                       ))}
//                     </div>
//                     <FieldError message={errors.govEmployee} />
//                   </div>

//                   {/* Conditional PH Fields (Spans full width if active) */}
//                   {formData.ph === 'Yes' && (
//                     <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-4 border-t border-outline-variant/30">
                      
//                       {/* 1. 40% Disability Question (Always shows if PH is Yes) */}
//                       <div>
//                         <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you a person with 40% disability?<RequiredMark /></p>
//                         <div className="flex gap-6 mt-3">
//                           {['Yes', 'No'].map((opt) => (
//                             <label key={`ph90-${opt}`} className="flex items-center gap-2 cursor-pointer group">
//                               <input
//                                 type="radio"
//                                 name="disability40Percent"
//                                 value={opt}
//                                 checked={formData.disability40Percent === opt}
//                                 onChange={handleDisability40PercentChange} // <-- Uses the new handler here
//                                 disabled={isAccountCreated}
//                                 className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
//                               />
//                               <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
//                             </label>
//                           ))}
//                         </div>
//                         <FieldError message={errors.disability40Percent} />
//                       </div>

//                       {/* 2. Type of Disability (ONLY shows if 40% is Yes) */}
//                       {formData.disability40Percent === 'Yes' && (
//                         <div>
//                           <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Type of Disability<RequiredMark /></label>
//                           <div className="relative">
//                             <select
//                               name="disabilityType"
//                               value={formData.disabilityType}
//                               onChange={handleInputChange}
//                               disabled={loading.disabilities || isAccountCreated}
//                               className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                             >
//                               <option value="" disabled hidden>
//                                 {loading.disabilities ? 'Loading...' : 'Please Select'}
//                               </option>
//                               {disabilities.map((disability: any, idx: number) => {
//                                 const label = disability.disabilityName ?? disability.name ?? disability.label ?? disability.type ?? '';
//                                 const key = disability.disabilityId ?? disability.id ?? idx;
//                                 return (
//                                   <option key={key} value={label}>
//                                     {label}
//                                   </option>
//                                 );
//                               })}
//                             </select>
//                             <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
//                           </div>
//                           {error.disabilities && (
//                             <p className="text-error font-label-sm text-[12px] mt-1">{error.disabilities}</p>
//                           )}
//                           <FieldError message={errors.disabilityType} />
//                         </div>
//                       )}
                      
//                     </div>
//                   )}

//                   {/* Conditional Gov Employee Fields (Spans full width if active) */}
//                   {formData.govEmployee === 'Yes' && (
//                     <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-4 border-t border-outline-variant/30">
//                       <div>
//                         <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Experience<RequiredMark /></label>
//                         <input
//                           type="text"
//                           name="experience"
//                           value={formData.experience}
//                           onChange={handleExperienceChange}
//                           disabled={isAccountCreated}
//                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                           placeholder="Enter years of experience"
//                           maxLength={2}
//                           inputMode="numeric"
//                         />
//                         <FieldError message={errors.experience} />
//                       </div>

//                       <div>
//                         <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Department<RequiredMark /></label>
//                         <input
//                           type="text"
//                           name="department"
//                           value={formData.department}
//                           onChange={handleDepartmentChange}
//                           disabled={isAccountCreated}
//                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                           placeholder="Enter your department"
//                         />
//                         <FieldError message={errors.department} />
//                       </div>
//                     </div>
//                   )}

//                 </div>
//               </div>

//               {/* ======================================================== */}
//               {/* SECTION: EMAIL & SECURITY                                */}
//               {/* ======================================================== */}
//               <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
//                 <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">1. Email & Security</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">E-mail Address<RequiredMark /></label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleEmailChange}
//                       disabled={isAccountCreated}
//                       className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       placeholder="Enter your email address"
//                     />
//                     <FieldError message={errors.email} />
//                     <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Please keep this Email ID active for the Recruitment process — your OTP is sent here]</p>
//                   </div>

//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Password<RequiredMark /></label>
//                     <div className="relative">
//                       <input
//                         type={showNewPassword ? 'text' : 'password'}
//                         name="password"
//                         value={formData.password}
//                         onChange={handleInputChange}
//                         disabled={isAccountCreated}
//                         className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                         placeholder="At least 8 characters"
//                         autoComplete="new-password"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowNewPassword((v) => !v)}
//                         disabled={isAccountCreated}
//                         className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg disabled:opacity-50"
//                       >
//                         {showNewPassword ? 'visibility_off' : 'visibility'}
//                       </button>
//                     </div>
//                     <FieldError message={errors.password} />
//                     <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">
//                       Must include an uppercase letter, a lowercase letter, a number, and a special character.
//                     </p>
//                   </div>

//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Confirm Password<RequiredMark /></label>
//                     <div className="relative">
//                       <input
//                         type={showConfirmNewPassword ? 'text' : 'password'}
//                         name="confirmPassword"
//                         value={formData.confirmPassword}
//                         onChange={handleInputChange}
//                         onPaste={blockPaste}
//                         disabled={isAccountCreated}
//                         className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                         placeholder="Re-enter your new password"
//                         autoComplete="new-password"
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowConfirmNewPassword((v) => !v)}
//                         disabled={isAccountCreated}
//                         className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg disabled:opacity-50"
//                       >
//                         {showConfirmNewPassword ? 'visibility_off' : 'visibility'}
//                       </button>
//                     </div>
//                     <FieldError message={errors.confirmPassword} />
//                   </div>

//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Captcha<RequiredMark /></label>
//                     <div className="flex flex-col xl:flex-row gap-4 items-start xl:items-center">
//                       <div className="bg-surface-container rounded-lg py-2.5 px-3 border border-outline-variant flex items-center gap-2 w-full xl:w-auto">
//                         <div
//                           className="px-1 py-1 bg-white flex items-center justify-center select-none border border-outline-variant/30 overflow-hidden"
//                           style={{ minWidth: '120px', minHeight: '40px' }}
//                         >
//                           {captchaLoading ? (
//                             <span className="text-sm text-outline animate-pulse">Loading...</span>
//                           ) : (
//                             <div
//                               dangerouslySetInnerHTML={{ __html: captchaSvg }}
//                               className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
//                             />
//                           )}
//                         </div>
//                         <button
//                           type="button"
//                           onClick={fetchCaptcha}
//                           disabled={captchaLoading || isAccountCreated}
//                           className="material-symbols-outlined shrink-0 text-[#0076b6] hover:rotate-180 transition-all duration-300 text-xl leading-none disabled:opacity-50"
//                         >
//                           refresh
//                         </button>
//                       </div>
//                       <div className="relative w-full">
//                         <input
//                           type="text"
//                           name="captchaInput"
//                           value={formData.captchaInput}
//                           onChange={handleInputChange}
//                           disabled={isValidatingCaptcha || isAccountCreated}
//                           className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                           placeholder="Enter security code"
//                         />
//                       </div>
//                     </div>
//                     <FieldError message={errors.captchaInput} />
//                   </div>
//                 </div>

//                 <div className="pt-4">
//                   <button
//                     type="button"
//                     onClick={handleEmailVerifySubmit}
//                     disabled={isSubmitting || isValidatingCaptcha || isAccountCreated}
//                     className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-md hover:shadow-lg transition-all active:scale-95 disabled:bg-green-600 disabled:opacity-100 disabled:cursor-not-allowed"
//                   >
//                     {isAccountCreated ? 'Email Verified ✓' : isSubmitting || isValidatingCaptcha ? 'Processing...' : 'Verify Email & Register'}
//                   </button>
//                 </div>
//               </div>

//               {/* ======================================================== */}
//               {/* SECTION: PHONE VERIFICATION                              */}
//               {/* ======================================================== */}
//               <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
//                 <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">2. Phone Verification</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 items-start">
//                   <div>
//                     <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Mobile No.<RequiredMark /></label>
//                     <input
//                       type="tel"
//                       name="mobile"
//                       value={formData.mobile}
//                       onChange={handleMobileChange}
//                       disabled={isAccountCreated} 
//                       className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
//                       placeholder="Enter your mobile number"
//                       maxLength={10}
//                       inputMode="numeric"
//                     />
//                     <FieldError message={errors.mobile} />
//                     <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Please keep this Mobile No. active for receiving communications]</p>
//                   </div>

//                   <div className="flex flex-col justify-end h-full pt-6 md:pt-0">
//                     <button
//                       type="button"
//                       onClick={handleStartPhoneVerification}
//                       disabled={!isAccountCreated || isStartingPhoneVerification}
//                       className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {!isAccountCreated ? 'Complete Email Verification First' : isStartingPhoneVerification ? 'Sending...' : 'Verify Phone'}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//             </div>

//             <div className="text-center pt-10">
//               <p className="text-on-surface-variant font-label-sm text-[12px] font-medium">
//                 Already registered? <Link to="/login" className="text-[#0076b6] font-bold hover:underline">Login here</Link>
//               </p>
//             </div>

//           </form>
//         </div>
//       </main>

//       {/* ======================================================== */}
//       {/* Cognito OTP verification modal (Email)                   */}
//       {/* ======================================================== */}
//       {showOtpModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
//             <div className="text-center space-y-2">
//               <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
//                 <span className="material-symbols-outlined text-2xl">mark_email_read</span>
//               </div>
//               <h3 className="text-xl font-bold text-on-surface">Verify your email</h3>
//               <p className="text-on-surface-variant text-sm">
//                 Enter the 6-digit code sent to <span className="font-semibold">{formData.email}</span>
//               </p>
//               {emailOtpTimer > 0 ? (
//                 <p className="text-amber-600 font-bold text-sm mt-1">
//                   OTP expires in: {formatTime(emailOtpTimer)}
//                 </p>
//               ) : (
//                 <p className="text-error font-bold text-sm mt-1">
//                   OTP Expired. Please resend.
//                 </p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 maxLength={6}
//                 value={otpValue}
//                 onChange={(e) => {
//                   setOtpValue(e.target.value.replace(/\D/g, ''));
//                   setOtpError(undefined);
//                 }}
//                 className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
//                 placeholder="------"
//               />
//               <FieldError message={otpError} />
//             </div>

//             <button
//               type="button"
//               onClick={handleVerifyOtp}
//               disabled={isVerifyingOtp || emailOtpTimer <= 0}
//               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
//             >
//               {isVerifyingOtp ? 'Verifying...' : 'Verify Email'}
//             </button>

//             <div className="flex items-center justify-between text-sm">
//               <button
//                 type="button"
//                 onClick={handleResendOtp}
//                 disabled={isResendingOtp || resendCooldown > 0}
//                 className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
//               >
//                 {resendCooldown > 0
//                   ? `Resend code in ${resendCooldown}s`
//                   : isResendingOtp
//                   ? 'Resending...'
//                   : 'Resend code'}
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowOtpModal(false);
//                   setOtpValue('');
//                   setOtpError(undefined);
//                 }}
//                 className="text-on-surface-variant hover:underline"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ======================================================== */}
//       {/* Disclaimer Modal (shown after OTP verification)          */}
//       {/* ======================================================== */}
//       {showDisclaimerModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
//             <div className="text-center space-y-2">
//               <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
//                 <span className="material-symbols-outlined text-2xl">warning</span>
//               </div>
//               <h3 className="text-xl font-bold text-on-surface">Important Disclaimer</h3>
//               <p className="text-on-surface-variant text-sm">
//                 You cannot change your information again once declared on the Registration page. Please ensure all details are correct.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={handleDisclaimerAccept}
//               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
//             >
//               I Understand & Continue
//             </button>
//           </div>
//         </div>
//       )}

//       {/* ======================================================== */}
//       {/* Cognito Mobile OTP verification modal                    */}
//       {/* ======================================================== */}
//       {showMobileOtpModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
//             <div className="text-center space-y-2">
//               <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
//                 <span className="material-symbols-outlined text-2xl">sms</span>
//               </div>
//               <h3 className="text-xl font-bold text-on-surface">Verify your mobile</h3>
//               <p className="text-on-surface-variant text-sm">
//                 Enter the 6-digit code sent to <span className="font-semibold">+91 {formData.mobile}</span>
//               </p>
//               {mobileOtpTimer > 0 ? (
//                 <p className="text-amber-600 font-bold text-sm mt-1">
//                   OTP expires in: {formatTime(mobileOtpTimer)}
//                 </p>
//               ) : (
//                 <p className="text-error font-bold text-sm mt-1">
//                   OTP Expired. Please resend.
//                 </p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 maxLength={6}
//                 value={mobileOtpValue}
//                 onChange={(e) => {
//                   setMobileOtpValue(e.target.value.replace(/\D/g, ''));
//                   setMobileOtpError(undefined);
//                 }}
//                 className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
//                 placeholder="------"
//               />
//               <FieldError message={mobileOtpError} />
//             </div>

//             <div className="flex gap-4">
//               <button
//                 type="button"
//                 onClick={handleVerifyMobileOtp}
//                 disabled={isVerifyingMobileOtp || mobileOtpTimer <= 0}
//                 className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
//               >
//                 {isVerifyingMobileOtp ? 'Verifying...' : 'Verify OTP'}
//               </button>
//               <button
//                 type="button"
//                 onClick={handleSkipMobileOtp}
//                 className="w-full bg-gray-200 text-gray-800 py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:bg-gray-300 transition-all active:scale-95"
//               >
//                 Skip
//               </button>
//             </div>

//             <div className="flex items-center justify-center text-sm">
//               <button
//                 type="button"
//                 onClick={handleResendMobileOtp}
//                 disabled={isResendingMobileOtp || mobileResendCooldown > 0}
//                 className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
//               >
//                 {mobileResendCooldown > 0
//                   ? `Resend SMS in ${mobileResendCooldown}s`
//                   : isResendingMobileOtp
//                   ? 'Resending...'
//                   : 'Resend SMS code'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ======================================================== */}
//       {/* Success Modal                                            */}
//       {/* ======================================================== */}
//       {showSuccessModal && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center space-y-6">
//             <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
//               <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
//             </div>
//             <h3 className="text-2xl font-bold text-on-surface">{successMessage.title}</h3>
//             <p className="text-on-surface-variant text-[15px]">
//               {successMessage.body}
//             </p>
//             <button
//               type="button"
//               onClick={() => {
//                 setShowSuccessModal(false);
//                 navigate('/login');
//               }}
//               className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
//             >
//               Go to Login
//             </button>
//           </div>
//         </div>
//       )}
      
//     </div>
//   );
// }

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  AlertTriangle, 
  Calendar, 
  ShieldCheck, 
  FileText, 
  ArrowLeft, 
  Home 
} from 'lucide-react';
export default function RegistrationForm() {
  return (
    <div className="bg-slate-900 text-slate-100 font-sans min-h-screen flex items-center justify-center p-4 sm:p-8">
=======
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getDistricts, getCategories, getPosts, getDisabilities, fetchCaptchaApi, validateCaptchaApi } from '../api/registrationApi'; // Adjust import path as needed
import { 
  sendOtp, 
  verifyOtp, 
  resendOtp, 
  login, 
  logout, 
  sendPhoneVerificationCode, 
  confirmPhoneVerificationCode 
} from '../auth/cognito'; // Adjust import path as needed
import {
  registrationSchema,
  otpSchema,
  flattenZodErrors,
  days,
  months,
  years,
  EMAIL_REGEX,
  MOBILE_REGEX,
  MIN_AGE,
  NOTIFICATION_DATE,
  calculateAgeAsOfNotification,
  hasExceededAgeLimit,
  getMaxAgeLimit,
} from '../schemas/registrationSchema'; // Adjust import path as needed

interface RegistrationFormData {
  postName: string;
  name: string;
  citizen: string;
  dialect: string;
  residencyConfirmed: boolean;
  gender: string;
  maritalStatus: string;
  reservationCategory: string;
  ph: string;
  disabilityType: string;
  disability40Percent: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  mobile: string;
  email: string;
  district: string;
  captchaInput: string;
  govEmployee: string;
  experience: string;
  department: string;
  password?: string;
  confirmPassword?: string;
}

type RegistrationFormErrors = Partial<Record<keyof RegistrationFormData, string>>;

interface District {
  districtId: number;
  stateId: number;
  districtName: string;
  isActive: boolean;
}

interface Category {
  value: number;
  label: string;
  subCategories: any[];
}

interface Post {
  postId: number;
  postName: string;
  isActive: boolean;
}

interface Disability {
  disabilityId: number;
  disabilityName: string;
  isActive: boolean;
}

const initialFormData: RegistrationFormData = {
  postName: '',
  name: '',
  citizen: 'Yes',
  dialect: '',
  residencyConfirmed: false,
  gender: '',
  maritalStatus: '',
  reservationCategory: '',
  ph: '',
  disabilityType: '',
  disability40Percent: '',
  dobDay: '',
  dobMonth: '',
  dobYear: '',
  mobile: '',
  email: '',
  district: '',
  captchaInput: '',
  govEmployee: '',
  experience: '',
  department: '',
  password: '',
  confirmPassword: ''
};

// Live DOB / age check — uses the same rules and messages as the DOB checks in registrationSchema.
// Returns undefined when the date is incomplete/invalid (the schema reports those) or when age is eligible.
const getDobAgeError = (data: RegistrationFormData): string | undefined => {
  const day = parseInt(data.dobDay, 10);
  const monthIndex = months.indexOf(data.dobMonth);
  const year = parseInt(data.dobYear, 10);
  if (monthIndex === -1 || !day || !year) return undefined;

  const dob = new Date(year, monthIndex, day);
  const isRealCalendarDate =
    dob.getFullYear() === year && dob.getMonth() === monthIndex && dob.getDate() === day;
  if (!isRealCalendarDate) return undefined;

  if (dob > NOTIFICATION_DATE) {
    return 'Date of birth cannot be after the date of notification (31-12-2026)';
  }

  const age = calculateAgeAsOfNotification(data.dobDay, data.dobMonth, data.dobYear);
  if (age === null) return undefined;

  if (age < MIN_AGE) {
    return `Candidate must be at least ${MIN_AGE} years old as on the date of notification (31-12-2026)`;
  }

  const maxAgeLimit = getMaxAgeLimit(data);
  if (hasExceededAgeLimit(data.dobDay, data.dobMonth, data.dobYear, maxAgeLimit)) {
    // maxAgeLimit is always above the base limit (the schema adds a fixed relaxation to every candidate)
    return `Age cannot exceed ${maxAgeLimit} years (including applicable relaxation) as on the date of notification (31-12-2026)`;
  }
  return undefined;
};

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-error font-label-sm text-[12px] mt-1">{message}</p> : null;

const RequiredMark = () => (
  <span className="text-error" aria-hidden="true"> *</span>
);

export default function RegistrationForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
  const [errors, setErrors] = useState<RegistrationFormErrors>({});
  
  // Track if the account was successfully created via Email Verification
  const [isAccountCreated, setIsAccountCreated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // ---- CAPTCHA State ----
  const [captchaId, setCaptchaId] = useState<string>('');
  const [captchaSvg, setCaptchaSvg] = useState<string>('');
  const [captchaLoading, setCaptchaLoading] = useState<boolean>(false);
  const [isValidatingCaptcha, setIsValidatingCaptcha] = useState<boolean>(false);

  // State for API data
  const [districts, setDistricts] = useState<District[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [disabilities, setDisabilities] = useState<Disability[]>([]);
  const [loading, setLoading] = useState({
    districts: false,
    categories: false,
    posts: false,
    disabilities: false
  });
  const [error, setError] = useState({
    districts: '',
    categories: '',
    posts: '',
    disabilities: ''
  });

  // ---- Cognito OTP verification state (Email) ----
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState<string | undefined>(undefined);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isResendingOtp, setIsResendingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [emailOtpTimer, setEmailOtpTimer] = useState(600); // 10 minutes

  // ---- Disclaimer Modal state ----
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(false);

  // ---- Mobile OTP verification state ----
  const [showMobileOtpModal, setShowMobileOtpModal] = useState(false);
  const [mobileOtpValue, setMobileOtpValue] = useState('');
  const [mobileOtpError, setMobileOtpError] = useState<string | undefined>(undefined);
  const [isVerifyingMobileOtp, setIsVerifyingMobileOtp] = useState(false);
  const [isStartingPhoneVerification, setIsStartingPhoneVerification] = useState(false);
  const [isResendingMobileOtp, setIsResendingMobileOtp] = useState(false);
  const [mobileResendCooldown, setMobileResendCooldown] = useState(0);
  const [mobileOtpTimer, setMobileOtpTimer] = useState(600); // 10 minutes

  // Password visibility
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  // ---- Success Modal State ----
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState({ title: '', body: '' });

  // Formatting Helper for 10-Min Timer
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Backend CAPTCHA Fetch
  const fetchCaptcha = async () => {
    try {
      setCaptchaLoading(true);
      const response = await fetchCaptchaApi();
      const data = response.data;

      if (response.status !== 200 || !data.success) {
        throw new Error(data.message || "Failed to load CAPTCHA");
      }

      setCaptchaId(data.captchaId);
      setCaptchaSvg(data.captchaSvg);
      setFormData((prev) => ({ ...prev, captchaInput: "" }));
      setErrors((prev) => ({ ...prev, captchaInput: undefined }));
    } catch (err: any) {
      console.error("CAPTCHA error:", err);
      const msg = err?.response?.data?.message || err?.message || "Failed to load CAPTCHA. Please refresh.";
      setErrors((prev) => ({ ...prev, captchaInput: msg }));
      toast.error(msg);
    } finally {
      setCaptchaLoading(false);
    }
  };

  const fetchDisabilities = async () => {
    if (disabilities.length > 0) return;

    setLoading(prev => ({ ...prev, disabilities: true }));
    try {
      const disabilitiesData = await getDisabilities();
      const rawList = Array.isArray(disabilitiesData?.data?.disabilities)
        ? disabilitiesData.data.disabilities
        : Array.isArray(disabilitiesData?.data)
        ? disabilitiesData.data
        : Array.isArray(disabilitiesData)
        ? disabilitiesData
        : [];
      if (rawList.length > 0 || disabilitiesData?.success) {
        setDisabilities(rawList);
        setError(prev => ({ ...prev, disabilities: '' }));
      } else {
        setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
      }
    } catch (err) {
      setError(prev => ({ ...prev, disabilities: 'Failed to load disability types' }));
      console.error('Error fetching disabilities:', err);
    } finally {
      setLoading(prev => ({ ...prev, disabilities: false }));
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(prev => ({ ...prev, districts: true }));
      try {
        const districtsData = await getDistricts();
        if (districtsData.success) {
          setDistricts(districtsData.data);
          setError(prev => ({ ...prev, districts: '' }));
        } else {
          setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
        }
      } catch (err) {
        setError(prev => ({ ...prev, districts: 'Failed to load districts' }));
      } finally {
        setLoading(prev => ({ ...prev, districts: false }));
      }

      setLoading(prev => ({ ...prev, categories: true }));
      try {
        const categoriesData = await getCategories();
        if (categoriesData.success) {
          setCategories(categoriesData.data);
          setError(prev => ({ ...prev, categories: '' }));
        } else {
          setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
        }
      } catch (err) {
        setError(prev => ({ ...prev, categories: 'Failed to load categories' }));
      } finally {
        setLoading(prev => ({ ...prev, categories: false }));
      }

      setLoading(prev => ({ ...prev, posts: true }));
      try {
        const postsData = await getPosts();
        const rawList = Array.isArray(postsData?.data?.posts)
          ? postsData.data.posts
          : Array.isArray(postsData?.data)
          ? postsData.data
          : Array.isArray(postsData)
          ? postsData
          : [];
        if (rawList.length > 0 || postsData?.success) {
          setPosts(rawList);
          const firstPostName = rawList[0]?.postName ?? rawList[0]?.name ?? rawList[0]?.title ?? rawList[0]?.post_name ?? '';
          setFormData(prev => ({ ...prev, postName: firstPostName }));
          setError(prev => ({ ...prev, posts: '' }));
        } else {
          setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
        }
      } catch (err) {
        setError(prev => ({ ...prev, posts: 'Failed to load posts' }));
      } finally {
        setLoading(prev => ({ ...prev, posts: false }));
      }
      
      await fetchCaptcha();
    };

    fetchData();
  }, []);

  // Cooldown timers for Resend Buttons
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  useEffect(() => {
    if (mobileResendCooldown <= 0) return;
    const timer = setInterval(() => setMobileResendCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [mobileResendCooldown]);

  // Expiry Countdown timers for Modals (10 minutes)
  useEffect(() => {
    if (!showOtpModal || emailOtpTimer <= 0) return;
    const timer = setInterval(() => setEmailOtpTimer((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [showOtpModal, emailOtpTimer]);

  useEffect(() => {
    if (!showMobileOtpModal || mobileOtpTimer <= 0) return;
    const timer = setInterval(() => setMobileOtpTimer((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [showMobileOtpModal, mobileOtpTimer]);

  
  
  const getMaxDaysInSelectedMonth = () => {
    const { dobMonth, dobYear } = formData;
    if (!dobMonth) return 31;
    
    const isNumericMonth = !isNaN(Number(dobMonth));
    const monthIndex = isNumericMonth
      ? parseInt(dobMonth, 10) - 1
      : new Date(`${dobMonth} 1, 2000`).getMonth();
    
    const year = dobYear ? parseInt(dobYear, 10) : 2024;
    return new Date(year, monthIndex + 1, 0).getDate();
  };

  useEffect(() => {
    const maxDays = getMaxDaysInSelectedMonth();
    if (formData.dobDay && parseInt(formData.dobDay, 10) > maxDays) {
      setFormData((prev) => ({ ...prev, dobDay: '' }));
    }
  }, [formData.dobMonth, formData.dobYear]);

  // Show the age eligibility error as soon as a full date of birth is selected.
  // The reservation category is chosen first because it decides the age relaxation.
  useEffect(() => {
    const { dobDay, dobMonth, dobYear, reservationCategory } = formData;

    if (!dobDay || !dobMonth || !dobYear) {
      // Date became incomplete: drop only a previously shown age error
      setErrors((prev) =>
        prev.dobYear && prev.dobYear.includes('date of notification')
          ? { ...prev, dobYear: undefined }
          : prev
      );
      return;
    }
    if (!reservationCategory) return;

    const ageError = getDobAgeError(formData);
    setErrors((prev) => (prev.dobYear === ageError ? prev : { ...prev, dobYear: ageError }));
  }, [
    formData.dobDay,
    formData.dobMonth,
    formData.dobYear,
    formData.reservationCategory,
    formData.govEmployee,
    formData.experience,
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // const handlePhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     ph: value,
  //     disabilityType: value === 'Yes' ? prev.disabilityType : '',
  //     disability40Percent: value === 'Yes' ? prev.disability40Percent : '',
  //   }));
  //   setErrors((prev) => ({
  //     ...prev,
  //     ph: undefined,
  //     disabilityType: undefined,
  //     disability40Percent: undefined,
  //   }));

  //   if (value === 'Yes') {
  //     fetchDisabilities();
  //   }
  // };

  // 1. Resets sub-fields whenever PH toggle changes
const handlePhChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { value } = e.target;

  setFormData((prev) => ({
    ...prev,
    ph: value,
    disability40Percent: '', // Always reset when switching PH status
    disabilityType: '',
  }));

  setErrors((prev) => ({
    ...prev,
    ph: undefined,
    disabilityType: undefined,
    disability40Percent: undefined,
  }));

  if (value === 'Yes') {
    fetchDisabilities();
  }
};

// 2. Automatically sets PH = 'No' if 40% disability = 'No'
const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { value } = e.target;

  setFormData((prev) => ({
    ...prev,
    disability40Percent: value,
    ph: value === 'No' ? 'No' : prev.ph,
    disabilityType: value === 'Yes' ? prev.disabilityType : '',
  }));

  setErrors((prev) => ({
    ...prev,
    disability40Percent: undefined,
    disabilityType: undefined,
    ...(value === 'No' ? { ph: undefined } : {}),
  }));
};

  const handleGovEmployeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      govEmployee: value,
      experience: value === 'Yes' ? prev.experience : '',
      department: value === 'Yes' ? prev.department : '',
    }));
    setErrors((prev) => ({
      ...prev,
      govEmployee: undefined,
      experience: undefined,
      department: undefined,
    }));
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 2);
    setFormData((prev) => ({ ...prev, experience: value }));
    setErrors((prev) => ({ ...prev, experience: undefined }));
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
    setFormData((prev) => ({ ...prev, department: value }));
    setErrors((prev) => ({ ...prev, department: undefined }));
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[0-9]/g, '').slice(0, 50);
    setFormData((prev) => ({ ...prev, name: value }));
    setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const getMobileHint = (value: string): string | undefined => {
    if (!value) return undefined;
    if (value.startsWith('0')) {
      return "Do not prefix '0'  before the mobile no.";
    }
    if (!MOBILE_REGEX.test(value)) {
      return 'Enter a valid 10-digit mobile number starting with 6-9.';
    }
    return undefined;
  };

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData((prev) => ({ ...prev, mobile: value }));
    setErrors((prev) => ({
      ...prev,
      mobile: getMobileHint(value),
    }));
  };

  const getEmailHint = (value: string): string | undefined => {
    if (!value) return undefined;
    if (!EMAIL_REGEX.test(value.trim())) {
      return 'Enter a valid email address.';
    }
    return undefined;
  };

  // const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     disability40Percent: value,
  //     // Clear the disability type if they switch 40% to 'No'
  //     disabilityType: value === 'Yes' ? prev.disabilityType : '', 
  //   }));
  //   setErrors((prev) => ({
  //     ...prev,
  //     disability40Percent: undefined,
  //     disabilityType: undefined,
  //   }));
  // };

  // const handleDisability40PercentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { value } = e.target;
    
  //   setFormData((prev) => ({
  //     ...prev,
  //     disability40Percent: value,
  //     // NEW: Automatically set PH to 'No' if 40% disability is 'No'
  //     ph: value === 'No' ? 'No' : prev.ph,
  //     // Clear the disability type if they switch 40% to 'No'
  //     disabilityType: value === 'Yes' ? prev.disabilityType : '', 
  //   }));
    
  //   setErrors((prev) => {
  //     const newErrors = {
  //       ...prev,
  //       disability40Percent: undefined,
  //       disabilityType: undefined,
  //     };
  //     // NEW: Clear the PH error if we automatically updated it
  //     if (value === 'No') {
  //       newErrors.ph = undefined;
  //     }
  //     return newErrors;
  //   });
  // };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value }));
    setErrors((prev) => ({
      ...prev,
      email: getEmailHint(value),
    }));
  };

  const blockPaste = (e: React.ClipboardEvent<HTMLInputElement>) => e.preventDefault();

  const validateCaptcha = async (): Promise<boolean> => {
    if (!captchaId) {
      const msg = "Please refresh CAPTCHA";
      setErrors((prev) => ({ ...prev, captchaInput: msg }));
      toast.warn(msg);
      return false;
    }

    if (!formData.captchaInput.trim()) {
      const msg = "Please enter CAPTCHA";
      setErrors((prev) => ({ ...prev, captchaInput: msg }));
      toast.warn(msg);
      return false;
    }

    try {
      setIsValidatingCaptcha(true);
      const response = await validateCaptchaApi(captchaId, formData.captchaInput.trim());
      const data = response.data;

      if (response.status !== 200 || !data.success) {
        const msg = data.message || "Invalid CAPTCHA. Please try again.";
        setErrors((prev) => ({ ...prev, captchaInput: msg }));
        toast.error(msg);
        await fetchCaptcha();
        return false;
      }

      return true;
    } catch (err: any) {
      console.error("CAPTCHA validation error:", err);
      const msg = err?.response?.data?.message || err?.message || "Failed to validate CAPTCHA";
      setErrors((prev) => ({ ...prev, captchaInput: msg }));
      toast.error(msg);
      await fetchCaptcha();
      return false;
    } finally {
      setIsValidatingCaptcha(false);
    }
  };

  // -------------------------------------------------------------
  // FORM SUBMISSION (Triggered by "Verify Email & Register")
  // -------------------------------------------------------------
  const handleEmailVerifySubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (isAccountCreated) return;
    
    const pwdRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
    if (!formData.password || !pwdRegex.test(formData.password)) {
      setErrors((prev) => ({ ...prev, password: "Must be at least 8 chars with an uppercase, lowercase, number, and special char." }));
      toast.error('Invalid password format.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match." }));
      toast.error('Passwords do not match.');
      return;
    }

    
    

    const result = registrationSchema.safeParse(formData);

    if (!result.success) {
      setErrors(flattenZodErrors(result.error));
      toast.error('Please fix the highlighted fields before continuing.');
      return;
    }

    const isCaptchaValid = await validateCaptcha();
    if (!isCaptchaValid) return; 

    setErrors({});
    setIsSubmitting(true);
    try {
      await sendOtp(result.data, formData.password);
      toast.success('OTP sent! Please check your email to verify your account.');
      setOtpValue('');
      setOtpError(undefined);
      setEmailOtpTimer(600); // Start the 10 min timer
      setShowOtpModal(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong while registering. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async () => {
    const result = otpSchema.safeParse({ otp: otpValue });
    if (!result.success) {
      setOtpError(result.error.issues[0]?.message ?? 'Enter a valid code');
      return;
    }

    setIsVerifyingOtp(true);
    try {
      await verifyOtp(formData.email, result.data.otp);
      toast.success('Email verified successfully!');
      setShowOtpModal(false);
      setOtpValue('');
      setOtpError(undefined);

      // Show disclaimer modal
      setShowDisclaimerModal(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid or expired code. Please try again.';
      setOtpError(message);
      toast.error(message);
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleDisclaimerAccept = async () => {
    setShowDisclaimerModal(false);

    try {
      // Login to finalize session & create account
      await login(formData.email, formData.password!);
      setIsAccountCreated(true);
      toast.success('Registration successful! You may now verify your mobile number.');
    } catch (err) {
      logout();
      setSuccessMessage({
        title: 'Registration Successful!',
        body: 'Your account has been created successfully. You can now log in.'
      });
      setShowSuccessModal(true);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setIsResendingOtp(true);
    try {
      await resendOtp(formData.email);
      toast.success('A new verification code has been sent to your email.');
      setResendCooldown(30);
      setEmailOtpTimer(600); // Reset 10 min timer
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
      toast.error(message);
    } finally {
      setIsResendingOtp(false);
    }
  };

  /* ---------------- Mobile OTP verification modal handlers ---------------- */

  const handleStartPhoneVerification = async () => {
    setIsStartingPhoneVerification(true);
    try {
      await sendPhoneVerificationCode();
      setMobileOtpTimer(600); // Start 10 min timer
      setShowMobileOtpModal(true);
      toast.success('A verification code has been sent to your mobile.');
      setMobileResendCooldown(30);
    } catch (err: any) {
      toast.error(err.message || 'Failed to send mobile OTP.');
    } finally {
      setIsStartingPhoneVerification(false);
    }
  };

  const handleVerifyMobileOtp = async () => {
    if (mobileOtpValue.length !== 6) {
      setMobileOtpError('Enter a valid 6-digit code');
      return;
    }

    setIsVerifyingMobileOtp(true);
    try {
      await confirmPhoneVerificationCode(mobileOtpValue);
      toast.success('Mobile verified successfully!');
      setShowMobileOtpModal(false);
      setMobileOtpValue('');
      setMobileOtpError(undefined);
      
      logout();

      setSuccessMessage({
        title: 'Registration Complete!',
        body: 'Your account has been created and mobile verified successfully. You can now log in.'
      });
      setShowSuccessModal(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid code. Please try again.';
      setMobileOtpError(message);
      toast.error(message);
    } finally {
      setIsVerifyingMobileOtp(false);
    }
  };

  const handleSkipMobileOtp = () => {
    setShowMobileOtpModal(false);
    logout();
    
    setSuccessMessage({
      title: 'Registration Successful!',
      body: 'Your account has been created successfully. You can verify your mobile number later. You can now log in.'
    });
    setShowSuccessModal(true);
  };

  const handleDialectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    
    // Update the form data with the selected value
    setFormData((prev) => ({ ...prev, dialect: value }));

    // Apply the eligibility validation
    if (value === 'No') {
      const msg = "You are not eligible for registration if you do not speak Manipuri or a tribal dialect.";
      setErrors((prev) => ({ ...prev, dialect: msg }));
      toast.error(msg);
    } else {
      // Clear the error if they choose 'Yes'
      setErrors((prev) => ({ ...prev, dialect: undefined }));
    }
  };

  const handleResendMobileOtp = async () => {
    if (mobileResendCooldown > 0) return;
    setIsResendingMobileOtp(true);
    try {
      await sendPhoneVerificationCode();
      toast.success('A new verification code has been sent to your mobile.');
      setMobileResendCooldown(30);
      setMobileOtpTimer(600); // Reset 10 min timer
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not resend the code. Please try again.';
      toast.error(message);
    } finally {
      setIsResendingMobileOtp(false);
    }
  };

  return (
    <div className="bg-background min-h-screen font-body-md text-on-surface">

      <ToastContainer position="top-right" autoClose={4000} newestOnTop pauseOnHover />

      {/* 2. Hero Section */}
      <header className="pt-24 pb-40 bg-[#0076b6] relative overflow-hidden flex flex-col items-center justify-center">
        <div className="relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold font-poppins tracking-tight text-white mb-2">
            Registration
          </h1>
        </div>
      </header>

      {/* 3. Main Form Island */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-32 pb-24 relative z-20">
        <div className="bg-white shadow-island rounded-[16px] p-6 sm:p-10 transition-transform duration-300 hover:shadow-xl">
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            
            <div className="space-y-8">
              
              {/* ======================================================== */}
              {/* SECTION: PERSONAL DETAILS                                */}
              {/* ======================================================== */}
              <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
                <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">Personal Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                  
                  {/* Field 1: Post Name */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Post Name<RequiredMark /></label>
                    <div className="relative">
                      <select
                        name="postName"
                        value={formData.postName}
                        onChange={handleInputChange}
                        className="w-full py-2.5 px-4 bg-gray-100 border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none cursor-not-allowed text-gray-500"
                        disabled 
                      >
                        <option value="" hidden disabled>{loading.posts ? 'Loading...' : 'Please Select'}</option>
                        {posts.map((post: any, idx: number) => {
                          const label = post.postName ?? post.name ?? post.title ?? post.post_name ?? '';
                          const key = post.postId ?? post.id ?? post.post_id ?? idx;
                          return (
                            <option key={key} value={label}>
                              {label}
                            </option>
                          );
                        })}
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                    </div>
                    {error.posts && (
                      <p className="text-error font-label-sm text-[12px] mt-1">{error.posts}</p>
                    )}
                    <FieldError message={errors.postName} />
                  </div>

                  {/* Field 2: Name of Candidate */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Name of Candidate<RequiredMark /></label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleNameChange}
                        disabled={isAccountCreated}
                        maxLength={50}
                        className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <FieldError message={errors.name} />
                  </div>

                  {/* Field 3: Reservation Category */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Reservation Category<RequiredMark /></label>
                    <div className="relative">
                      <select
                        name="reservationCategory"
                        value={formData.reservationCategory}
                        onChange={handleInputChange}
                        disabled={loading.categories || isAccountCreated}
                        className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="" disabled hidden>
                          {loading.categories ? 'Loading...' : 'Please Select'}
                        </option>
                        {categories.map((category) => (
                          <option key={category.value} value={category.label}>
                            {category.label}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                    </div>
                    {error.categories && (
                      <p className="text-error font-label-sm text-[12px] mt-1">{error.categories}</p>
                    )}
                    <FieldError message={errors.reservationCategory} />
                  </div>

                  {/* Field 4: DOB */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Date of Birth(Age as on 31/12/2026)<RequiredMark /></label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Day', field: 'dobDay' as const, options: days.slice(0, getMaxDaysInSelectedMonth()) },
                        { label: 'Month', field: 'dobMonth' as const, options: months },
                        { label: 'Year', field: 'dobYear' as const, options: years },
                      ].map((item) => (
                        <div key={item.field} className="relative">
                          <select
                            name={item.field}
                            value={formData[item.field]}
                            onChange={handleInputChange}
                            disabled={isAccountCreated}
                            className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none text-on-surface-variant disabled:bg-gray-100 disabled:cursor-not-allowed"
                          >
                            <option value="">{item.label}</option>
                            {item.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-xs">expand_more</span>
                        </div>
                      ))}
                    </div>
                    <FieldError message={errors.dobDay || errors.dobMonth || errors.dobYear} />
                  </div>

                  {/* Field 5: Dialect */}
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Can you speak Manipuri or any tribal dialect of Manipur?<RequiredMark /></p>
                    <div className="flex gap-6 mt-3">
                      {['Yes', 'No'].map((opt) => (
                        <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name="dialect"
                            value={opt}
                            checked={formData.dialect === opt}
                            // onChange={handleInputChange}
                            onChange={handleDialectChange}
                            disabled={isAccountCreated}
                            className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                          <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.dialect} />
                  </div>

                  {/* Field 6: Residency */}
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">The candidate must be a permanent resident of Manipur.<RequiredMark /></p>
                    <label className="flex items-center gap-3 cursor-pointer group mt-3">
                      <input
                        type="checkbox"
                        name="residencyConfirmed"
                        checked={formData.residencyConfirmed}
                        onChange={handleCheckboxChange}
                        disabled={isAccountCreated}
                        className="w-5 h-5 text-[#0076b6] border-outline rounded focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                      <span className="font-body-md text-on-surface group-hover:text-[#0076b6] transition-colors">I hereby confirm that I am a permanent resident of Manipur.</span>
                    </label>
                    <FieldError message={errors.residencyConfirmed} />
                  </div>

                  {/* Field 7: Gender */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Gender<RequiredMark /></label>
                    <div className="relative">
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        disabled={isAccountCreated}
                        className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="" disabled hidden>Please Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                    </div>
                    <FieldError message={errors.gender} />
                  </div>

                  {/* Field 8: Marital Status */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Marital Status<RequiredMark /></label>
                    <div className="relative">
                      <select
                        name="maritalStatus"
                        value={formData.maritalStatus}
                        onChange={handleInputChange}
                        disabled={isAccountCreated}
                        className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="" disabled hidden>Please Select</option>
                        <option value="married">Married</option>
                        <option value="unmarried">Unmarried</option>
                        <option value="Divorced">Widow/Divorced women/women judicialy separated</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                    </div>
                    <FieldError message={errors.maritalStatus} />
                  </div>

                  {/* Field 9: Citizen */}
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you a citizen of India?<RequiredMark /></p>
                    <div className="flex gap-6 mt-3">
                      {['Yes'].map((opt) => (
                        <label key={opt} className="flex items-center gap-2 cursor-not-allowed group">
                          <input
                            type="radio"
                            name="citizen"
                            value={opt}
                            checked={formData.citizen === opt}
                            onChange={handleInputChange}
                            disabled
                            className="w-5 h-5 text-[#0076b6] border-outline disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                          <span className="font-body-md text-gray-500">{opt}</span>
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.citizen} />
                  </div>

                  {/* Field 10: Select District */}
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Select District<RequiredMark /></label>
                    <div className="relative">
                      <select
                        name="district"
                        value={formData.district}
                        onChange={handleInputChange}
                        disabled={loading.districts || isAccountCreated}
                        className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      >
                        <option value="" disabled hidden>
                          {loading.districts ? 'Loading...' : 'Please Select'}
                        </option>
                        {districts.map((district) => (
                          <option key={district.districtId} value={district.districtName}>
                            {district.districtName}
                          </option>
                        ))}
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                    </div>
                    {error.districts && (
                      <p className="text-error font-label-sm text-[12px] mt-1">{error.districts}</p>
                    )}
                    <FieldError message={errors.district} />
                    <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Select your district of residence]</p>
                  </div>

                  {/* Field 11: PH Toggle */}
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Person with Disability(Pwd)<RequiredMark /></p>
                    <div className="flex gap-6 mt-3">
                      {['Yes', 'No'].map((opt) => (
                        <label key={`ph-${opt}`} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name="ph"
                            value={opt}
                            checked={formData.ph === opt}
                            onChange={handlePhChange}
                            disabled={isAccountCreated}
                            className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                          <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
                        </label>
                      ))}
                    </div>
                    {formData.ph === 'Yes' && (
                      <p className="text-error font-label-sm text-[12px] italic mt-2">[Must have a minimum of 40% specified disability]</p>
                    )}
                    <FieldError message={errors.ph} />
                  </div>

                  {/* Field 12: Govt Employee Toggle */}
                  <div>
                    <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you State Government Employees?<RequiredMark /></p>
                    <div className="flex gap-6 mt-3">
                      {['Yes', 'No'].map((opt) => (
                        <label key={`gov-${opt}`} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            type="radio"
                            name="govEmployee"
                            value={opt}
                            checked={formData.govEmployee === opt}
                            onChange={handleGovEmployeeChange}
                            disabled={isAccountCreated}
                            className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
                          />
                          <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.govEmployee} />
                  </div>

                  {/* Conditional PH Fields (Spans full width if active) */}
                  {formData.ph === 'Yes' && (
                    <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-4 border-t border-outline-variant/30">
                      
                      {/* 1. 40% Disability Question (Always shows if PH is Yes) */}
                      <div>
                        <p className="font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Are you a person with 40% disability?<RequiredMark /></p>
                        <div className="flex gap-6 mt-3">
                          {['Yes', 'No'].map((opt) => (
                            <label key={`ph90-${opt}`} className="flex items-center gap-2 cursor-pointer group">
                              <input
                                type="radio"
                                name="disability40Percent"
                                value={opt}
                                checked={formData.disability40Percent === opt}
                                onChange={handleDisability40PercentChange} // <-- Uses the new handler here
                                disabled={isAccountCreated}
                                className="w-5 h-5 text-[#0076b6] border-outline focus:ring-[#0076b6] disabled:opacity-60 disabled:cursor-not-allowed"
                              />
                              <span className="font-body-md group-hover:text-[#0076b6] transition-colors">{opt}</span>
                            </label>
                          ))}
                        </div>
                        <FieldError message={errors.disability40Percent} />
                      </div>

                      {/* 2. Type of Disability (ONLY shows if 40% is Yes) */}
                      {formData.disability40Percent === 'Yes' && (
                        <div>
                          <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Type of Disability<RequiredMark /></label>
                          <div className="relative">
                            <select
                              name="disabilityType"
                              value={formData.disabilityType}
                              onChange={handleInputChange}
                              disabled={loading.disabilities || isAccountCreated}
                              className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg appearance-none focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                            >
                              <option value="" disabled hidden>
                                {loading.disabilities ? 'Loading...' : 'Please Select'}
                              </option>
                              {disabilities.map((disability: any, idx: number) => {
                                const label = disability.disabilityName ?? disability.name ?? disability.label ?? disability.type ?? '';
                                const key = disability.disabilityId ?? disability.id ?? idx;
                                return (
                                  <option key={key} value={label}>
                                    {label}
                                  </option>
                                );
                              })}
                            </select>
                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                          </div>
                          {error.disabilities && (
                            <p className="text-error font-label-sm text-[12px] mt-1">{error.disabilities}</p>
                          )}
                          <FieldError message={errors.disabilityType} />
                        </div>
                      )}
                      
                    </div>
                  )}

                  {/* Conditional Gov Employee Fields (Spans full width if active) */}
                  {formData.govEmployee === 'Yes' && (
                    <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-4 border-t border-outline-variant/30">
                      <div>
                        <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Experience<RequiredMark /></label>
                        <input
                          type="text"
                          name="experience"
                          value={formData.experience}
                          onChange={handleExperienceChange}
                          disabled={isAccountCreated}
                          className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Enter years of experience"
                          maxLength={2}
                          inputMode="numeric"
                        />
                        <FieldError message={errors.experience} />
                      </div>

                      <div>
                        <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Department<RequiredMark /></label>
                        <input
                          type="text"
                          name="department"
                          value={formData.department}
                          onChange={handleDepartmentChange}
                          disabled={isAccountCreated}
                          className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Enter your department"
                        />
                        <FieldError message={errors.department} />
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* ======================================================== */}
              {/* SECTION: EMAIL & SECURITY                                */}
              {/* ======================================================== */}
              <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
                <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">1. Email & Security</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">E-mail Address<RequiredMark /></label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleEmailChange}
                      disabled={isAccountCreated}
                      className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Enter your email address"
                    />
                    <FieldError message={errors.email} />
                    <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Note: Please keep this Email ID active for the Recruitment process — your OTP is sent here]</p>
                  </div>

                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Password<RequiredMark /></label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        disabled={isAccountCreated}
                        className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((v) => !v)}
                        disabled={isAccountCreated}
                        className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg disabled:opacity-50"
                      >
                        {showNewPassword ? 'visibility_off' : 'visibility'}
                      </button>
                    </div>
                    <FieldError message={errors.password} />
                    <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">
                      Must include an uppercase letter, a lowercase letter, a number, and a special character.
                    </p>
                  </div>

                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Confirm Password<RequiredMark /></label>
                    <div className="relative">
                      <input
                        type={showConfirmNewPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        onPaste={blockPaste}
                        disabled={isAccountCreated}
                        className="w-full py-2.5 px-4 pr-11 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="Re-enter your new password"
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmNewPassword((v) => !v)}
                        disabled={isAccountCreated}
                        className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline text-lg disabled:opacity-50"
                      >
                        {showConfirmNewPassword ? 'visibility_off' : 'visibility'}
                      </button>
                    </div>
                    <FieldError message={errors.confirmPassword} />
                  </div>

                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Captcha<RequiredMark /></label>
                    <div className="flex flex-col xl:flex-row gap-4 items-start xl:items-center">
                      <div className="bg-surface-container rounded-lg py-2.5 px-3 border border-outline-variant flex items-center gap-2 w-full xl:w-auto">
                        <div
                          className="px-1 py-1 bg-white flex items-center justify-center select-none border border-outline-variant/30 overflow-hidden"
                          style={{ minWidth: '120px', minHeight: '40px' }}
                        >
                          {captchaLoading ? (
                            <span className="text-sm text-outline animate-pulse">Loading...</span>
                          ) : (
                            <div
                              dangerouslySetInnerHTML={{ __html: captchaSvg }}
                              className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                            />
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={fetchCaptcha}
                          disabled={captchaLoading || isAccountCreated}
                          className="material-symbols-outlined shrink-0 text-[#0076b6] hover:rotate-180 transition-all duration-300 text-xl leading-none disabled:opacity-50"
                        >
                          refresh
                        </button>
                      </div>
                      <div className="relative w-full">
                        <input
                          type="text"
                          name="captchaInput"
                          value={formData.captchaInput}
                          onChange={handleInputChange}
                          disabled={isValidatingCaptcha || isAccountCreated}
                          className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Enter security code"
                        />
                      </div>
                    </div>
                    <FieldError message={errors.captchaInput} />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleEmailVerifySubmit}
                    disabled={isSubmitting || isValidatingCaptcha || isAccountCreated}
                    className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-md hover:shadow-lg transition-all active:scale-95 disabled:bg-green-600 disabled:opacity-100 disabled:cursor-not-allowed"
                  >
                    {isAccountCreated ? 'Email Verified ✓' : isSubmitting || isValidatingCaptcha ? 'Processing...' : 'Verify Email & Register'}
                  </button>
                </div>
              </div>

              {/* ======================================================== */}
              {/* SECTION: PHONE VERIFICATION                              */}
              {/* ======================================================== */}
              <div className="bg-slate-50 border border-outline-variant/50 p-6 sm:p-8 rounded-xl space-y-6">
                <h3 className="text-lg font-bold text-[#0076b6] border-b border-outline-variant/50 pb-2">2. Phone Verification</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 items-start">
                  <div>
                    <label className="block font-label-md text-[14px] font-semibold text-on-surface-variant mb-2">Mobile No.<RequiredMark /></label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleMobileChange}
                      disabled={isAccountCreated} 
                      className="w-full py-2.5 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 transition-all font-body-md outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Enter your mobile number"
                      maxLength={10}
                      inputMode="numeric"
                    />
                    <FieldError message={errors.mobile} />
                    <p className="text-on-surface-variant/70 font-label-sm text-[12px] mt-2">[Please keep this Mobile No. active for receiving communications]</p>
                  </div>

                  <div className="flex flex-col justify-end h-full pt-6 md:pt-0">
                    <button
                      type="button"
                      onClick={handleStartPhoneVerification}
                      disabled={!isAccountCreated || isStartingPhoneVerification}
                      className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {!isAccountCreated ? 'Complete Email Verification First' : isStartingPhoneVerification ? 'Sending...' : 'Verify Phone'}
                    </button>
                  </div>
                </div>
              </div>

            </div>

            <div className="text-center pt-10">
              <p className="text-on-surface-variant font-label-sm text-[12px] font-medium">
                Already registered? <Link to="/login" className="text-[#0076b6] font-bold hover:underline">Login here</Link>
              </p>
            </div>

          </form>
        </div>
      </main>

      {/* ======================================================== */}
      {/* Cognito OTP verification modal (Email)                   */}
      {/* ======================================================== */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
                <span className="material-symbols-outlined text-2xl">mark_email_read</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Verify your email</h3>
              <p className="text-on-surface-variant text-sm">
                Enter the 6-digit code sent to <span className="font-semibold">{formData.email}</span>
              </p>
              {emailOtpTimer > 0 ? (
                <p className="text-amber-600 font-bold text-sm mt-1">
                  OTP expires in: {formatTime(emailOtpTimer)}
                </p>
              ) : (
                <p className="text-error font-bold text-sm mt-1">
                  OTP Expired. Please resend.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otpValue}
                onChange={(e) => {
                  setOtpValue(e.target.value.replace(/\D/g, ''));
                  setOtpError(undefined);
                }}
                className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
                placeholder="------"
              />
              <FieldError message={otpError} />
            </div>

            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={isVerifyingOtp || emailOtpTimer <= 0}
              className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isVerifyingOtp ? 'Verifying...' : 'Verify Email'}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={isResendingOtp || resendCooldown > 0}
                className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
              >
                {resendCooldown > 0
                  ? `Resend code in ${resendCooldown}s`
                  : isResendingOtp
                  ? 'Resending...'
                  : 'Resend code'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowOtpModal(false);
                  setOtpValue('');
                  setOtpError(undefined);
                }}
                className="text-on-surface-variant hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* Disclaimer Modal (shown after OTP verification)          */}
      {/* ======================================================== */}
      {showDisclaimerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                <span className="material-symbols-outlined text-2xl">warning</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Important Disclaimer</h3>
              <p className="text-on-surface-variant text-sm">
                You cannot change your information again once declared on the Registration page. Please ensure all details are correct.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDisclaimerAccept}
              className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              I Understand & Continue
            </button>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* Cognito Mobile OTP verification modal                    */}
      {/* ======================================================== */}
      {showMobileOtpModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#0076b6]/10 flex items-center justify-center text-[#0076b6]">
                <span className="material-symbols-outlined text-2xl">sms</span>
              </div>
              <h3 className="text-xl font-bold text-on-surface">Verify your mobile</h3>
              <p className="text-on-surface-variant text-sm">
                Enter the 6-digit code sent to <span className="font-semibold">+91 {formData.mobile}</span>
              </p>
              {mobileOtpTimer > 0 ? (
                <p className="text-amber-600 font-bold text-sm mt-1">
                  OTP expires in: {formatTime(mobileOtpTimer)}
                </p>
              ) : (
                <p className="text-error font-bold text-sm mt-1">
                  OTP Expired. Please resend.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={mobileOtpValue}
                onChange={(e) => {
                  setMobileOtpValue(e.target.value.replace(/\D/g, ''));
                  setMobileOtpError(undefined);
                }}
                className="w-full text-center tracking-[0.5em] text-lg py-3 px-4 bg-white border border-outline-variant rounded-lg focus:border-[#0076b6] focus:ring-2 focus:ring-[#0076b6]/20 outline-none"
                placeholder="------"
              />
              <FieldError message={mobileOtpError} />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={handleVerifyMobileOtp}
                disabled={isVerifyingMobileOtp || mobileOtpTimer <= 0}
                className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isVerifyingMobileOtp ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                type="button"
                onClick={handleSkipMobileOtp}
                className="w-full bg-gray-200 text-gray-800 py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:bg-gray-300 transition-all active:scale-95"
              >
                Skip
              </button>
            </div>

            <div className="flex items-center justify-center text-sm">
              <button
                type="button"
                onClick={handleResendMobileOtp}
                disabled={isResendingMobileOtp || mobileResendCooldown > 0}
                className="text-[#0076b6] font-semibold hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed"
              >
                {mobileResendCooldown > 0
                  ? `Resend SMS in ${mobileResendCooldown}s`
                  : isResendingMobileOtp
                  ? 'Resending...'
                  : 'Resend SMS code'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* Success Modal                                            */}
      {/* ======================================================== */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface">{successMessage.title}</h3>
            <p className="text-on-surface-variant text-[15px]">
              {successMessage.body}
            </p>
            <button
              type="button"
              onClick={() => {
                setShowSuccessModal(false);
                navigate('/login');
              }}
              className="w-full bg-[#0076b6] text-white py-3 rounded-full font-label-md text-[14px] font-bold shadow-lg hover:shadow-xl transition-all active:scale-95"
            >
              Go to Login
            </button>
          </div>
        </div>
      )}
>>>>>>> main
      
      {/* MAIN CONTAINER CARD */}
      <div className="max-w-2xl w-full bg-[#001f33]/80 backdrop-blur-md border border-[#00476D] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 text-center relative overflow-hidden">
        
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#0076b6]/20 rounded-full blur-3xl pointer-events-none" />

        {/* TOP ALERT ICON */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shadow-inner">
            <AlertTriangle className="w-8 h-8" />
          </div>
        </div>

        {/* REGISTRATION CLOSED PILL BADGE */}
        <div className="inline-block">
          <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            REGISTRATION CLOSED
          </span>
        </div>

        {/* EXAM TITLE */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Recruitment of 80 Special Primary Teachers
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-wider font-semibold">
            Advt. No. 02/2026 | Manipur Staff Selection Commission
          </p>
        </div>

        {/* TWO-COLUMN STATUS TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          
          {/* Registration Deadline Tile */}
          <div className="bg-[#002b47]/60 border border-[#00476D] rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider block">
                REGISTRATION DEADLINE
              </span>
              <span className="text-sm font-bold text-white block mt-0.5">
                September 06, 2026
              </span>
              <span className="text-xs font-medium text-rose-400 block mt-1">
                Concluded (05:00 PM)
              </span>
            </div>
          </div>

          {/* Correction Window Tile */}
          <div className="bg-[#002b47]/60 border border-[#00476D] rounded-2xl p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase text-slate-400 tracking-wider block">
                CORRECTION WINDOW
              </span>
              <span className="text-sm font-bold text-white block mt-0.5">
                To Be Announced
              </span>
              <span className="text-xs font-medium text-emerald-400 block mt-1">
                Access details via portal
              </span>
            </div>
          </div>

        </div>

        {/* INSTRUCTIONS CARD */}
        <div className="bg-[#002b47]/40 border border-[#00476D]/60 rounded-2xl p-5 text-left space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <FileText className="w-4 h-4" />
            <span>Important Instructions for Registered Candidates</span>
          </div>
          
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
            <li>
              Ensure you have successfully completed the fee payment and printed your confirmation page before the deadline.
            </li>
            <li>
              Keep a safe printout of your submitted application form and transaction receipt for document verification.
            </li>
            <li>
              Admit cards and CBT examination schedules will be issued strictly through the official MSSC portal.
            </li>
          </ul>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            to="/login"
            className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm font-bold transition flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Go to Candidate Login
          </Link>

          <Link
            to="/"
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#0076b6] hover:bg-[#005c8f] text-white text-sm font-bold shadow-lg shadow-[#0076b6]/20 transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> Return to MSSC Home
          </Link>
        </div>

      </div>
    </div>
  );
}