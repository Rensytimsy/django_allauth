import VerifyEmail from "@/app/components/verifyEmail";

export default async function VerifyEmailKey({params}: {params: Promise<{ key: string}>}){
    const {key} = await params;
    return(
        <VerifyEmail email_key={key} />
    )
}