import { useMemo } from "react";
import dummyImg from "../../assets/image/artikel-dummy.svg";

const DUMMY_ARTICLES = [
    {
        id: 1,
        slug: "tips-menyimpan-pakaian-agar-tetap-wangi-dan-awet",
        title: "Tips Menyimpan Pakaian Agar Tetap Wangi dan Awet",
        category: "Pakaian",
        date: "16 Juni 2026",
        author: "Jerome Napoline",
        image: dummyImg,
        intro:
        "Menyimpan pakaian dengan cara yang tepat tidak hanya membantu lebih awet, tetapi juga menjaga kualitas dan kesegarannya. Berikut beberapa tips yang bisa kamu terapkan:",
        tips: [
        "Pastikan pakaian dalam keadaan bersih dan kering.",
        "Gunakan Hanger yang sesuai untuk jenis pakaian.",
        "Simpan di tempat yang sejuk dan tidak lembap.",
        ],
    },
    {
        id: 2,
        slug: "cara-menyimpan-barang-elektronik-agar-tidak-mudah-rusak",
        title: "Cara Menyimpan Barang Elektronik Agar Tidak Mudah Rusak",
        category: "Elektronik",
        date: "14 Juni 2026",
        author: "Chicco Jericho",
        image: dummyImg,
        intro:
        "Barang elektronik rentan terhadap debu dan kelembapan jika disimpan sembarangan. Terapkan langkah sederhana berikut agar perangkatmu tetap awet:",
        tips: [
        "Bersihkan debu pada bodi dan port sebelum disimpan.",
        "Lepas baterai jika perangkat tidak digunakan dalam waktu lama.",
        "Gunakan kotak tertutup yang dilengkapi silica gel untuk menyerap lembap.",
        ],
    },
    {
        id: 3,
        slug: "panduan-menyimpan-barang-di-rumah-dengan-rapi",
        title: "Panduan Menyimpan Barang di Rumah Dengan Rapi",
        category: "Perabotan",
        date: "12 Juni 2026",
        author: "Sintya Marisca",
        image: dummyImg,
        intro:
        "Rumah yang rapi membuat aktivitas sehari-hari terasa lebih nyaman. Mulailah menata barang dengan panduan praktis berikut:",
        tips: [
        "Kelompokkan barang berdasarkan fungsi dan frekuensi pemakaian.",
        "Manfaatkan kotak penyimpanan bertumpuk dan beri label di bagian depan.",
        "Letakkan barang yang sering dipakai di area yang mudah dijangkau.",
        ],
    },
    {
        id: 4,
        slug: "cara-merawat-perabotan-dapur-agar-lebih-awet",
        title: "Cara Merawat Perabotan Dapur Agar Lebih Awet",
        category: "Perabotan",
        date: "10 Juni 2026",
        author: "Agung Aji",
        image: dummyImg,
        intro:
        "Peralatan dapur yang dirawat dengan baik akan bertahan bertahun-tahun dan tetap higienis saat digunakan:",
        tips: [
        "Segera cuci dan keringkan peralatan berbahan logam agar tidak berkarat.",
        "Hindari menumpuk wajan antilengket secara langsung tanpa pelapis.",
        "Simpan pisau di rak khusus atau strip magnet agar ketajamannya terjaga.",
        ],
    },
    {
        id: 5,
        slug: "tips-charging-hp-yang-benar-agar-baterai-lebih-awet",
        title: "Tips Charging HP yang Benar agar Baterai Lebih Awet",
        category: "Elektronik",
        date: "08 Juni 2026",
        author: "Mario Setyo",
        image: dummyImg,
        intro:
        "Kebiasaan mengisi daya sangat berpengaruh pada kesehatan baterai ponsel dalam jangka panjang:",
        tips: [
        "Gunakan charger dan kabel original atau bersertifikasi resmi.",
        "Usahakan menjaga daya baterai di rentang 20% hingga 80%.",
        "Hindari bermain game berat saat ponsel sedang diisi daya agar tidak panas berlebih.",
        ],
    },
    {
        id: 6,
        slug: "tips-menyimpan-jaket-agar-tidak-berjamur-dan-tetap-awet",
        title: "Tips Menyimpan Jaket agar Tidak Berjamur dan Tetap Awet",
        category: "Pakaian",
        date: "06 Juni 2026",
        author: "Amira Budi",
        image: dummyImg,
        intro:
        "Jaket berbahan kulit, denim, maupun parasut membutuhkan perlakuan khusus saat disimpan di lemari:",
        tips: [
        "Angin-anginkan jaket setelah dipakai sebelum dimasukkan ke lemari.",
        "Gunakan hanger berbahu lebar agar bentuk bahu jaket tidak berubah.",
        "Beri pelindung kain berpori (breathable cover) dan hindari plastik kedap udara.",
        ],
    },
    {
        id: 7,
        slug: "cara-merawat-aksesoris-kulit-dan-jam-tangan",
        title: "Cara Merawat Aksesoris Kulit dan Jam Tangan Agar Tidak Mengelupas",
        category: "Aksesoris",
        date: "04 Juni 2026",
        author: "Jerome Napoline",
        image: dummyImg,
        intro:
        "Aksesoris berbahan kulit mudah kering dan mengelupas jika tidak dirawat secara rutin:",
        tips: [
        "Lap permukaan kulit dengan kain mikrofiber lembut setelah digunakan.",
        "Oleskan pelembap khusus kulit secara berkala agar tidak retak.",
        "Simpan di dalam kotak jam atau pouch terpisah agar tidak saling tergores.",
        ],
    },
    ];

    export function useArtikel({ category = "", search = "", limit } = {}) {
    const articles = useMemo(() => {
        let result = DUMMY_ARTICLES;

        if (category && category.toLowerCase() !== "semua") {
        result = result.filter(
            (item) => item.category.toLowerCase() === category.toLowerCase()
        );
        }

        if (search.trim()) {
        const q = search.toLowerCase();
        result = result.filter(
            (item) =>
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.author.toLowerCase().includes(q)
        );
        }

        if (limit) {
        result = result.slice(0, limit);
        }

        return result;
    }, [category, search, limit]);

    return {
        articles,
        isLoading: false,
    };
    }

    export function useDetailArtikel(slug) {
    return useMemo(() => {
        const article = DUMMY_ARTICLES.find((item) => item.slug === slug) || null;
        const relatedArticles = DUMMY_ARTICLES.filter(
        (item) => item.slug !== slug
        ).slice(0, 3);

        return {
        article,
        relatedArticles,
        isLoading: false,
        };
    }, [slug]);
}