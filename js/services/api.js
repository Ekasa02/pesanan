const ApiService = {

    async getData() {

        try {

            const response = await fetch('data/dataBahanAjar.json');

            if (!response.ok) {
                throw new Error('Gagal memuat data JSON');
            }

            const data = await response.json();

            return data;

        } catch (error) {

            console.error('API Error:', error);

            return {
                upbjjList: [],
                kategoriList: [],
                pengirimanList: [],
                paket: [],
                stok: [],
                tracking: []
            };

        }

    }

};