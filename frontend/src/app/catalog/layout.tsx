import CommonLayout from "@/app/(common)/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <CommonLayout>
            <div className="w-svw">
                {children}
            </div>
        </CommonLayout>
    );
}