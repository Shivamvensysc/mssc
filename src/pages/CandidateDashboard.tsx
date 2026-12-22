// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../api/interceptor';
// import ShowallDeatilsPage from '../components/ShowallDeatilsPage';
// import { Loader2 } from 'lucide-react';

// export default function CandidateDashboard() {
//   const [isLoading, setIsLoading] = useState(true);
//   const [applicationData, setApplicationData] = useState<any>(null);
//   const navigate = useNavigate();
//   const BASE_URL = import.meta.env.VITE_API_BASE_URL ;

//   useEffect(() => {
//     const fetchApplicationData = async () => {
//       try {
//         const token = localStorage.getItem('accessToken');
//         if (!token) {
//           navigate('/login');
//           return;
//         }

//         const response = await api.get(`${BASE_URL}/application/steps/all`, {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         if (response.data.success) {
//           const data = response.data.data;
          
//           // Check if the application is fully submitted
//           if (data.isSubmitted === true && data.status === 'submitted') {
//             setApplicationData(data); // Store data to show the details page
//           } else {
//             // If NOT submitted, automatically redirect them to fill the form
//             navigate('/candidate/application', { replace: true });
//           }
//         }
//       } catch (error) {
//         console.error('Failed to fetch application data:', error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchApplicationData();
//   }, [navigate, BASE_URL]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
//         <div className="text-center">
//           <Loader2 className="animate-spin mx-auto mb-4 text-[#0076b6]" size={48} />
//           <p className="text-sm text-gray-500">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   // Render the final details page if the user has completed everything
//   if (applicationData) {
//     return <ShowallDeatilsPage applicationData={applicationData} />;
//   }

//   return null;
// }

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/interceptor';
import ShowallDeatilsPage from '../components/ShowallDeatilsPage';
import { Loader2 } from 'lucide-react';

export default function CandidateDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [applicationData, setApplicationData] = useState<any>(null);
  const [editWindow, setEditWindow] = useState<any>(null);
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_API_BASE_URL ;

  useEffect(() => {
    const fetchApplicationData = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await api.get(`${BASE_URL}/application/steps/all`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
          const data = response.data.data;
          
          // Check if the application is fully submitted
          if (data.isSubmitted === true && data.status === 'submitted') {
            setApplicationData(data); // Store data to show the details page
            setEditWindow(response.data.editWindow ?? null);
          } else {
            // If NOT submitted, automatically redirect them to fill the form
            navigate('/candidate/application', { replace: true });
          }
        }
      } catch (error) {
        console.error('Failed to fetch application data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplicationData();
  }, [navigate, BASE_URL]);

  // Edit window: only the Sponsor No. and RCI CRR Number can be edited (sent as a personalInfo update)
  const handleSaveSponsorNo = async (sponsorNo: string, rciNumber: string) => {
    const token = localStorage.getItem('accessToken');
    const step0 = applicationData?.steps?.step0 || {};
    const step1 = applicationData?.steps?.step1 || {};
    const pInfo = step1.personalInfo || {};
    const str = (v: any) => (v === undefined || v === null ? '' : String(v));
    const yesNo = (v: any) => (v === true || v === 'yes' || v === 'Yes' ? 'yes' : 'no');

    // DOB must be sent as DD-MM-YYYY
    const normalizeDob = (raw: any) => {
      const v = str(raw).trim();
      if (/^\d{4}-\d{2}-\d{2}/.test(v)) {
        const [y, m, d] = v.slice(0, 10).split('-');
        return `${d}-${m}-${y}`;
      }
      return v.replace(/\//g, '-');
    };

    const buildAddress = (a: any = {}) => ({
      village: str(a.village ?? a.street),
      city: str(a.city),
      state: str(a.state),
      district: str(a.district),
      pincode: str(a.pincode),
      policeStation: str(a.policeStation),
    });

    const buildEducation = (e: any = {}) => ({
      college: str(e.college),
      board: str(e.board),
      year: str(e.year),
      percentage: str(e.percentage),
    });

    const address = step1.address || {};
    const education = step1.education || {};
    const te = step1.teachereligibilit || step1.teacherEligibility || {};

    const payload = {
      personalInfo: {
        name: str(pInfo.name || step0.fullName),
        dob: normalizeDob(pInfo.dob || step0.dateOfBirth),
        gender: str(pInfo.gender || step0.gender),
        district: str(pInfo.district || step0.selectDistrict),
        maritalStatus: str(pInfo.maritalStatus || step0.maritalStatus),
        mobile: str(pInfo.mobile || step0.mobileNumber),
        email: str(pInfo.email || step0.emailId),
        fatherName: str(pInfo.fatherName),
        motherName: str(pInfo.motherName),
        nationality: str(pInfo.nationality || step0.nationality),
        reservationCategory: str(pInfo.reservationCategory || step0.reservationCategory),
        pwdStatus: yesNo(pInfo.pwdStatus !== undefined ? pInfo.pwdStatus : step0.isPwd),
        typeOfDisability: str(pInfo.typeOfDisability || step0.type_of_disability),
        is40Percent: yesNo(pInfo.is40Percent),
        isScribe: yesNo(pInfo.isScribe || step1.isScribe),
        stateGovEmployee: yesNo(pInfo.stateGovEmployee !== undefined ? pInfo.stateGovEmployee : step0.govEmployee),
        sponsoredExchange: 'yes',
        identificationMarks: str(pInfo.identificationMarks || step0.identificationMark1),
        examCity: str(pInfo.examCity),
        sponsorNo,
      },
      address: {
        permanent: buildAddress(address.permanent),
        correspond: buildAddress(address.correspond || address.correspondence),
        sameAsPermanent: !!address.sameAsPermanent,
      },
      education: {
        '10th': buildEducation(education['10th']),
        '12th': buildEducation(education['12th']),
        graduation: buildEducation(education.graduation),
        postGraduation: buildEducation(education.postGraduation),
      },
      teacherEligibility: {
        tenPlusTwoTrack: str(te.tenPlusTwoTrack),
        dedQual: str(te.dedQual),
        dedInstitution: str(te.dedInstitution),
        crossDisabilityPeriod: str(te.crossDisabilityPeriod),
        rciNumber,
        trainingNotAvailable: !!te.trainingNotAvailable,
        tet1Passed: !!te.tet1Passed,
      },
    };

    await api.patch(
      `${BASE_URL}/auth/candidate/step-1`,
      payload,
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Reflect the new value on screen
    setApplicationData((prev: any) => ({
      ...prev,
      steps: {
        ...prev.steps,
        step1: {
          ...prev.steps?.step1,
          personalInfo: { ...prev.steps?.step1?.personalInfo, sponsorNo },
          teachereligibilit: { ...prev.steps?.step1?.teachereligibilit, rciNumber },
        },
      },
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA]">
        <div className="text-center">
          <Loader2 className="animate-spin mx-auto mb-4 text-[#0076b6]" size={48} />
          <p className="text-sm text-gray-500">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Render the final details page if the user has completed everything
  if (applicationData) {
    return (
      <ShowallDeatilsPage
        applicationData={applicationData}
        editWindow={editWindow}
        onSaveSponsorNo={handleSaveSponsorNo}
      />
    );
  }

  return null;
}