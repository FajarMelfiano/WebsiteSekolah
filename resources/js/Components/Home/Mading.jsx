import { Link } from '@inertiajs/react';
import useReveal from '@/hooks/useReveal';
import { ArrowRight, BookOpen, User, GraduationCap } from '@phosphor-icons/react';

export default function Mading({ madings = [] }) {
    const titleRef = useReveal();

    if (madings.length === 0) return null;

    return (
        <section id="mading" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section — Rata Tengah */}
                <div className="text-center mb-6 sm:mb-12" ref={titleRef}>
                    <h2 className="text-xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                        Mading Murid
                    </h2>
                    <div className="w-12 sm:w-24 h-1 bg-accent-500 mx-auto mt-2 sm:mt-4 rounded-full"></div>
                    <p className="mt-2 sm:mt-4 text-[10px] sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        Apresiasi karya dan kreativitas terbaru dari murid-murid kami.
                    </p>
                </div>

                {/* Grid Karya — Responsif 3 kolom di HP seperti Berita */}
                <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
                    {madings.map((item) => (
                        <div
                            key={item.id}
                            className="group bg-slate-50 dark:bg-slate-800 rounded-lg sm:rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 flex flex-col reveal"
                        >
                            {/* Gambar / Placeholder */}
                            <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-700">
                                {item.gambar_url ? (
                                    <img
                                        src={item.gambar_url}
                                        alt={item.judul}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-500">
                                        <BookOpen size={20} className="sm:w-12 sm:h-12" weight="duotone" />
                                    </div>
                                )}
                                <span className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-accent-500 text-white text-[7px] sm:text-[10px] font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md uppercase tracking-wider shadow-md">
                                    {item.kategori}
                                </span>
                            </div>

                            {/* Konten */}
                            <div className="p-2 sm:p-5 flex flex-col flex-grow">
                                <h3 className="font-display font-bold text-[11px] sm:text-lg text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors line-clamp-2 mb-1 sm:mb-3 leading-snug">
                                    {item.judul}
                                </h3>

                                <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-[7px] sm:text-xs text-slate-600 dark:text-slate-400 mb-1 sm:mb-4">
                                    <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">
                                        <User size={10} className="sm:w-3.5 sm:h-3.5 text-primary-500 dark:text-accent-400" /> {item.nama_murid}
                                    </span>
                                    <span className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md">
                                        <GraduationCap size={10} className="sm:w-3.5 sm:h-3.5 text-primary-500 dark:text-accent-400" /> {item.kelas}
                                    </span>
                                </div>

                                {item.konten && (
                                    <p className="text-[8px] sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 italic font-serif mt-auto border-l-2 border-slate-300 dark:border-slate-600 pl-1.5 sm:pl-3 leading-tight">
                                        "{item.konten}"
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tombol Lihat Semua Karya (Di Bawah Grid) */}
                <div className="text-center mt-6 sm:mt-10 reveal">
                    <Link
                        href="/galeri-murid"
                        className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-primary-600 hover:bg-primary-700 text-white text-[10px] sm:text-base font-medium rounded-md sm:rounded-xl shadow-lg shadow-primary-600/20 transition-all active:scale-95 sm:hover:-translate-y-0.5 group"
                    >
                        Lihat Semua Karya
                        <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

            </div>
        </section>
    );
}