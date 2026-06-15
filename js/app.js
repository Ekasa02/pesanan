new Vue({

    el: '#app',

    data: {

        loading: true,

        tab: 'stok',

        upbjjList: [],
        kategoriList: [],
        pengirimanList: [],
        paket: [],

        stok: [],
        tracking: []

    },

    async created() {

        await this.loadData();

    },

    methods: {

        async loadData() {

            this.loading = true;

            const data = await ApiService.getData();

            this.upbjjList = data.upbjjList || [];
            this.kategoriList = data.kategoriList || [];
            this.pengirimanList = data.pengirimanList || [];
            this.paket = data.paket || [];
            this.stok = data.stok || [];

            // Konversi tracking dari JSON ke array yang lebih mudah dipakai
            this.tracking = [];

            if (data.tracking) {

                data.tracking.forEach(item => {

                    const doNumber = Object.keys(item)[0];

                    this.tracking.push({
                        noDO: doNumber,
                        ...item[doNumber]
                    });

                });

            }

            this.loading = false;

        },

        updateStok(newData) {

            this.stok = [...newData];

        },

        updateTracking(newData) {

            this.tracking = [...newData];

        }

    }

});