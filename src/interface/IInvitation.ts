export interface IInvitation {
    festivalId: number;
    festivalAccept: number;
    cancelDetail: string;
    // --- Property information
    establishmentName: string;
    establishmentDirectorName: string;
    establishmentEmail: string;
    establishmentPhoneNumber: string;
    // --- banda info
    bandStyle: string;
    bandNumberMembers: number;
    // --- leadership
    nameCommanderGeneral: string;
    nameSubComanderGeneral: string;
    // --- instructor
    nameGeneralInstructor: string;
    phoneNumberGeneralInstructor: string;
    emailGeneralInstructor: string;
    // --- HISTORICAL OVERVIEW
    historicalOverview: string;
}