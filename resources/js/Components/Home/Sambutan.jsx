import useReveal from '@/hooks/useReveal';
import { ArrowRight } from '@phosphor-icons/react';

export default function Sambutan({ kepalaSekolah }) {
    const leftRef = useReveal();
    const rightRef = useReveal();

    const fotoUrl = kepalaSekolah?.foto
        ? `/storage/${kepalaSekolah.foto}`
        : '/image/kepala-sekolah.png';

    return (
        <section id="profil" className="py-12 sm:py-16 md:py-20 bg-slate-50 dark:bg-slate-950 islamic-pattern">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* ====== TAMPILAN DESKTOP (2 KOLOM) ====== */}
                <div className="hidden md:grid grid-cols-2 gap-12 items-center">
                    
                    {/* Kiri: Foto */}
                    <div className="relative" ref={leftRef}>
                        <div className="absolute -inset-4 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-800 dark:to-accent-800 rounded-3xl blur-2xl opacity-30"></div>
                        <img
                            src={fotoUrl}
                            alt={kepalaSekolah?.nama || 'Kepala Sekolah'}
                            className="relative w-[75%] rounded-3xl shadow-xl object-cover aspect-[3/4]"
                        />
                    </div>

                    {/* Kanan: Teks */}
                    <div ref={rightRef}>
                        <div className="mb-6 text-left">
                            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 mb-1">
                                Sambutan
                            </p>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                                Kepala Sekolah
                            </h2>
                            <div className="w-16 h-1 bg-primary-600 dark:bg-accent-400 mt-4 rounded-full"></div>
                        </div>

                        <div className="prose prose-base prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-justify md:text-left">
                            <p className="whitespace-pre-line leading-relaxed">
                                {kepalaSekolah?.sambutan}
                            </p>
                        </div>

                        <div className="mt-6 text-left">
                            <p className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                                {kepalaSekolah?.nama}
                            </p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Kepala SMP Islam Watestanjung
                            </p>
                        </div>

                        <div className="text-left mt-6">
                            <a
                                href="/profil"
                                className="inline-flex items-center text-primary-600 dark:text-accent-400 font-medium hover:text-primary-700 group transition-colors"
                            >
                                Baca Selengkapnya
                                <ArrowRight size={16} className="ml-1.5 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </div>
                </div>


                {/* ====== TAMPILAN ANDROID (1 KOLOM) ====== */}
                <div className="flex md:hidden flex-col items-center max-w-4xl mx-auto">
                    
                    {/* Judul (Rata Tengah) */}
                    <div className="mb-6 text-center">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 mb-1">
                            Sambutan
                        </p>
                        <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                            Kepala Sekolah
                        </h2>
                        <div className="w-10 h-1 bg-primary-600 dark:bg-accent-400 mt-2 rounded-full mx-auto"></div>
                    </div>

                    {/* Foto & Nama di Tengah */}
                    <div className="relative mb-8 flex flex-col items-center">
                        <div className="relative w-48 mb-4">
                            <div className="absolute -inset-2 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-800 dark:to-accent-800 rounded-xl blur-md opacity-30"></div>
                            <img
                                src={fotoUrl}
                                alt={kepalaSekolah?.nama || 'Kepala Sekolah'}
                                className="relative w-full rounded-xl shadow-lg object-cover aspect-[3/4]"
                            />
                        </div>
                        <div className="text-center">
                            <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                                {kepalaSekolah?.nama}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Kepala SMP Islam Watestanjung
                            </p>
                        </div>
                    </div>

                    {/* Teks Sambutan */}
                    <div className="prose prose-sm prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-justify w-full">
                        <p className="whitespace-pre-line leading-relaxed text-sm">
                            {kepalaSekolah?.sambutan}
                        </p>
                    </div>

                    {/* Tombol Baca Selengkapnya (Tengah) */}
                    <div className="text-center mt-6">
                        <a
                            href="/profil"
                            className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 group"
                        >
                            Baca Selengkapnya
                            <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}