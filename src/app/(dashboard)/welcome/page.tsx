import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Anchor, Footprints, List, ServerCog, Wand2, Syringe, CodeXml, BrainCircuit, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Rocket,
    title: "Mulai",
    description: "Selamat datang di RE:Flex! Aplikasi ini adalah seperangkat alat canggih untuk rekayasa terbalik (reverse engineering) pada aplikasi, terutama game. Anda dapat menjelajahi berbagai fitur melalui menu di sebelah kiri.",
  },
  {
    icon: Anchor,
    title: "1. Auto Hooking",
    description: "Gunakan fitur ini untuk secara otomatis 'mengait' (hook) ke fungsi-fungsi penting dalam library target. Ini memungkinkan Anda untuk memonitor atau memodifikasi perilaku fungsi tersebut. Cukup aktifkan sakelar untuk fungsi yang ingin Anda kait.",
  },
  {
    icon: Footprints,
    title: "2. Tracer",
    description: "Lacak pemanggilan fungsi dan akses memori secara real-time. Halaman ini akan menampilkan log detail dari aktivitas aplikasi, membantu Anda memahami alur kerja internalnya.",
  },
  {
    icon: List,
    title: "3. Enum Generation",
    description: "Secara otomatis menghasilkan 'enum' (enumerations) dari library target. Enum sangat berguna untuk memahami kode dan struktur data, seperti status permainan atau tipe item.",
  },
  {
    icon: ServerCog,
    title: "4. RVA Trigger",
    description: "Memicu fungsi tertentu di sisi server berdasarkan alamat virtual relatif (RVA). Ini berguna untuk menguji fungsi internal dari jarak jauh tanpa interaksi langsung di dalam aplikasi.",
  },
  {
    icon: Wand2,
    title: "5. Modification Methods",
    description: "Terapkan berbagai metode modifikasi kode seperti Smali Injection atau Hex Patching. Pilih metode dan target yang Anda inginkan untuk mengubah perilaku aplikasi.",
  },
  {
    icon: Syringe,
    title: "6. Injection",
    description: "Suntikkan kode C++ kustom Anda langsung ke aplikasi target. Anda bisa menulis kode, memilih opsi lanjutan seperti anti-deteksi, dan langsung menyuntikkannya.",
  },
  {
    icon: CodeXml,
    title: "7. AI Code Generation",
    description: "Manfaatkan AI untuk membuat badan kode C++ secara otomatis. Cukup berikan 'function signature' dan deskripsi perilaku yang Anda inginkan, dan AI akan menuliskannya untuk Anda.",
  },
  {
    icon: BrainCircuit,
    title: "8. AI Cheat Agent",
    description: "Agen AI otonom yang dapat menganalisis lingkungan game dan detail aplikasi untuk menyarankan metode cheat yang optimal. Jelaskan cheat yang Anda inginkan, dan AI akan memberikan analisis risiko dan instruksi injeksi.",
  },
];


export default function WelcomePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Panduan Penggunaan RE:Flex</CardTitle>
          <CardDescription>
            Langkah demi langkah untuk menggunakan berbagai fitur rekayasa terbalik.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
