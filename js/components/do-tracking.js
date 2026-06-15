Vue.component('do-tracking', {

    props: {

        tracking: {
            type: Array,
            required: true
        },

        paket: {
            type: Array,
            required: true
        },

        pengirimanList: {
            type: Array,
            required: true
        }

    },

    data() {

        return {

            trackingData: JSON.parse(
                JSON.stringify(this.tracking)
            ),

            keyword: '',

            selectedPaket: '',

            form: {

                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                tanggalKirim: '',
                total: 0

            },

            progressText: '',

            selectedTrackingIndex: null

        }

    },

    computed: {

        filteredTracking() {

            if (!this.keyword) {

                return this.trackingData;

            }

            const keyword =
                this.keyword.toLowerCase();

            return this.trackingData.filter(item => {

                return (
                    item.noDO
                        .toLowerCase()
                        .includes(keyword)
                    ||
                    item.nim
                        .toLowerCase()
                        .includes(keyword)
                );

            });

        },

        selectedPaketData() {

            return this.paket.find(item =>
                item.kode === this.form.paket
            );

        }

    },

    watch: {

        form: {

            handler() {

                this.$emit(
                    'update-tracking',
                    this.trackingData
                );

            },

            deep: true

        },

        'form.paket'(newValue) {

            const paketDipilih =
                this.paket.find(item =>
                    item.kode === newValue
                );

            if (paketDipilih) {

                this.form.total =
                    paketDipilih.harga;

            }

        }

    },

    methods: {

        generateDONumber() {

            const year =
                new Date().getFullYear();

            const sequence =
                String(
                    this.trackingData.length + 1
                ).padStart(3, '0');

            return `DO${year}-${sequence}`;

        },

        formatRupiah(value) {

            return new Intl.NumberFormat(
                'id-ID',
                {
                    style: 'currency',
                    currency: 'IDR'
                }
            ).format(value);

        },

        formatTanggal(dateString) {

            const date =
                new Date(dateString);

            return date.toLocaleDateString(
                'id-ID',
                {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                }
            );

        },

        resetSearch() {

            this.keyword = '';

        },

        searchByEnter(event) {

            if (event.key === 'Enter') {

                return;

            }

        },        validateForm() {

            if (!this.form.nim) {
                alert('NIM wajib diisi');
                return false;
            }

            if (!this.form.nama) {
                alert('Nama wajib diisi');
                return false;
            }

            if (!this.form.ekspedisi) {
                alert('Ekspedisi wajib dipilih');
                return false;
            }

            if (!this.form.paket) {
                alert('Paket wajib dipilih');
                return false;
            }

            return true;

        },

        saveDO() {

            if (!this.validateForm()) {
                return;
            }

            const newDO = {

                noDO: this.generateDONumber(),

                nim: this.form.nim,

                nama: this.form.nama,

                status: 'Dalam Perjalanan',

                ekspedisi: this.form.ekspedisi,

                tanggalKirim:
                    this.form.tanggalKirim ||
                    new Date().toISOString().split('T')[0],

                paket: this.form.paket,

                total: this.form.total,

                perjalanan: [
                    {
                        waktu: new Date().toLocaleString('id-ID'),
                        keterangan: 'Delivery Order dibuat'
                    }
                ]

            };

            this.trackingData.push(newDO);

            this.resetForm();

        },

        resetForm() {

            this.form = {

                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                tanggalKirim: '',
                total: 0

            };

        },

        addProgress(index) {

            if (!this.progressText) {
                alert('Masukkan keterangan perjalanan');
                return;
            }

            this.trackingData[index]
                .perjalanan
                .push({

                    waktu:
                        new Date()
                        .toLocaleString('id-ID'),

                    keterangan:
                        this.progressText

                });

            this.progressText = '';

        },

        handleEsc(event) {

            if (event.key === 'Escape') {

                this.resetSearch();

            }

        }

    },

    mounted() {

        window.addEventListener(
            'keydown',
            this.handleEsc
        );

    },

    beforeDestroy() {

        window.removeEventListener(
            'keydown',
            this.handleEsc
        );

    },

    template: `
    <div>

        <div class="card shadow-sm mb-4">

            <div class="card-header bg-success text-white">
                Tracking Delivery Order
            </div>

            <div class="card-body">

                <div class="row">

                    <div class="col-md-3 mb-3">

                        <input
                            class="form-control"
                            placeholder="NIM"
                            v-model="form.nim"
                            @keyup.enter="saveDO">

                    </div>

                    <div class="col-md-3 mb-3">

                        <input
                            class="form-control"
                            placeholder="Nama"
                            v-model="form.nama"
                            @keyup.enter="saveDO">

                    </div>

                    <div class="col-md-3 mb-3">

                        <select
                            class="form-select"
                            v-model="form.ekspedisi">

                            <option value="">
                                Pilih Ekspedisi
                            </option>

                            <option
                                v-for="item in pengirimanList"
                                :key="item.kode"
                                :value="item.nama">

                                {{ item.nama }}

                            </option>

                        </select>

                    </div>

                    <div class="col-md-3 mb-3">

                        <input
                            type="date"
                            class="form-control"
                            v-model="form.tanggalKirim">

                    </div>

                </div>

                <div class="row">

                    <div class="col-md-6">

                        <select
                            class="form-select"
                            v-model="form.paket">

                            <option value="">
                                Pilih Paket Bahan Ajar
                            </option>

                            <option
                                v-for="item in paket"
                                :key="item.kode"
                                :value="item.kode">

                                {{ item.kode }} - {{ item.nama }}

                            </option>

                        </select>

                    </div>

                    <div class="col-md-3">

                        <input
                            class="form-control"
                            :value="formatRupiah(form.total)"
                            readonly>

                    </div>

                    <div class="col-md-3">

                        <button
                            class="btn btn-success w-100"
                            @click="saveDO">

                            Simpan DO

                        </button>

                    </div>

                </div>                <div
                    v-if="selectedPaketData"
                    class="package-box">

                    <h6>Detail Paket</h6>

                    <p>
                        <strong>Kode:</strong>
                        {{ selectedPaketData.kode }}
                    </p>

                    <p>
                        <strong>Nama:</strong>
                        {{ selectedPaketData.nama }}
                    </p>

                    <p>
                        <strong>Isi Paket:</strong>
                    </p>

                    <ul>

                        <li
                            v-for="(item,index) in selectedPaketData.isi"
                            :key="index">

                            {{ item }}

                        </li>

                    </ul>

                </div>

            </div>

        </div>

        <div class="card shadow-sm mb-4">

            <div class="card-header">
                Pencarian Delivery Order
            </div>

            <div class="card-body">

                <input
                    class="form-control"
                    placeholder="Cari Nomor DO atau NIM"
                    v-model="keyword"
                    @keyup.enter="searchByEnter"
                    @keyup.esc="resetSearch">

                <small class="text-muted">
                    Tekan Enter untuk mencari dan Esc untuk reset
                </small>

            </div>

        </div>

        <div
            v-if="filteredTracking.length===0"
            class="empty-data">

            Tidak ada data tracking ditemukan

        </div>

        <div
            v-for="(item,index) in filteredTracking"
            :key="index"
            class="card shadow-sm mb-4">

            <div class="card-header bg-light">

                <div class="row">

                    <div class="col-md-4">
                        <strong>{{ item.noDO }}</strong>
                    </div>

                    <div class="col-md-4">
                        {{ item.nama }}
                    </div>

                    <div class="col-md-4 text-end">
                        {{ item.status }}
                    </div>

                </div>

            </div>

            <div class="card-body">

                <div class="row mb-3">

                    <div class="col-md-3">
                        <strong>NIM</strong><br>
                        {{ item.nim }}
                    </div>

                    <div class="col-md-3">
                        <strong>Ekspedisi</strong><br>
                        {{ item.ekspedisi }}
                    </div>

                    <div class="col-md-3">
                        <strong>Tanggal Kirim</strong><br>
                        {{ formatTanggal(item.tanggalKirim) }}
                    </div>

                    <div class="col-md-3">
                        <strong>Total</strong><br>
                        {{ formatRupiah(item.total) }}
                    </div>

                </div>

                <h6>Riwayat Perjalanan</h6>

                <div class="timeline">

                    <div
                        class="timeline-item"
                        v-for="(jalan,i) in item.perjalanan"
                        :key="i">

                        <div class="timeline-time">
                            {{ jalan.waktu }}
                        </div>

                        <div class="timeline-desc">
                            {{ jalan.keterangan }}
                        </div>

                    </div>

                </div>

                <hr>

                <div class="row">

                    <div class="col-md-9">

                        <input
                            class="form-control"
                            placeholder="Tambah status perjalanan"
                            v-model="progressText">

                    </div>

                    <div class="col-md-3">

                        <button
                            class="btn btn-primary w-100"
                            @click="addProgress(index)">

                            Tambah Progress

                        </button>

                    </div>

                </div>

            </div>

        </div>

    </div>
    `

});