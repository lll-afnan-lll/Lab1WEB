import { getPosts } from "@/app/lib/posts";
import { fetchExternal } from "@/app/services/external";

export async function GET(req: Request) {
    const url = new URL(req.url);
    
    // 1. ดึงค่า source (news หรือ products)
    const source = url.searchParams.get("source") === "news" ? "news" : "products";
    
    // 2. ดึงค่า q (คำค้นหา) และจัดการตัดช่องว่าง (trim)
    const q = url.searchParams.get("q")?.trim() || undefined;

    // 3. ดึงข้อมูลโพสต์ภายในเครื่อง (My Posts)
    const internal = getPosts();

    try {
        // 4. พยายามดึงข้อมูลภายนอกโดยส่งทั้ง source และ q เข้าไป
        const external = await fetchExternal(source, q);
        
        return Response.json({ 
            source, 
            q, 
            internal, 
            external 
        });

    } catch (error) {
        // 5. กรณี API ภายนอกพัง (Degrade Gracefully) 
        // จะยังคงส่งข้อมูล internal ไปให้หน้าเว็บทำงานต่อได้ แต่แจ้ง error แทน
        console.error("Aggregation Error:", error);
        
        return Response.json(
            { 
                source, 
                q, 
                internal, 
                external: [], 
                error: "External API unavailable" 
            },
            { status: 200 } // ส่ง 200 เพื่อให้ฝั่ง Client ไม่ Error จนหน้าขาว
        );
    }
}