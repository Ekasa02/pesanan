Vue.component('ba-stock-table', {

    props: {

        stok: {
            type: Array,
            required: true
        },

        upbjjList: {
            type: Array,
            required: true
        },

        kategoriList: {
            type: Array,
            required: true
        }

    },

    data() {

        return {

            stockData: JSON.parse(JSON.stringify(this.stok)),

            selectedUpbjj: '',
            selectedKategori: '',
            sortBy: '',
            showReorderOnly: false,

            showDeleteModal: false,
            deleteIndex: null,

            editIndex: null,

            form: {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: '',
                safety: '',
                catatanHTML: ''
            }

        }

    },

    computed: {

        filteredStock() {

            let data = [...this.stockData];

            if (this.selectedUpbjj) {

                data = data.filter(item =>
                    item.upbjj === this.selectedUpbjj
                );

            }

            if (this.selectedKategori) {

                data = data.filter(item =>
                    item.kategori === this.selectedKategori
                );

            }

            if (this.showReorderOnly) {

                data = data.filter(item =>
                    item.qty < item.safety ||
                    item.qty === 0
                );

            }

            if (this.sortBy === 'judul') {

                data.sort((a, b) =>
                    a.judul.localeCompare(b.judul)
                );

            }

            if (this.sortBy === 'harga') {

                data.sort((a, b) =>
                    a.harga - b.harga
                );

            }

            if (this.sortBy === 'stok') {

                data.sort((a, b) =>
                    a.qty - b.qty
                );

            }

            return data;

        },

        kategoriFiltered() {

            if (!this.selectedUpbjj) {
                return [];
            }

            return this.kategoriList;

        }

    },

    watch: {

        selectedUpbjj() {

            this.selectedKategori = '';

        },

        stockData: {

            handler() {

                this.$emit(
                    'update-stok',
                    this.stockData
                );

            },

            deep: true

        }

    },

    methods: {

        formatRupiah(value) {

            return new Intl.NumberFormat(
                'id-ID',
                {
                    style: 'currency',
                    currency: 'IDR'
                }
            ).format(value);

        },

        resetFilter() {

            this.selectedUpbjj = '';
            this.selectedKategori = '';
            this.sortBy = '';
            this.showReorderOnly = false;

        },        validateForm() {

            if (!this.form.kode) {
                alert('Kode mata kuliah wajib diisi');
                return false;
            }

            if (!this.form.judul) {
                alert('Judul mata kuliah wajib diisi');
                return false;
            }

            if (!this.form.kategori) {
                alert('Kategori wajib dipilih');
                return false;
            }

            if (!this.form.upbjj) {
                alert('UPBJJ wajib dipilih');
                return false;
            }

            if (!this.form.harga) {
                alert('Harga wajib diisi');
                return false;
            }

            return true;

        },

        saveData() {

            if (!this.validateForm()) {
                return;
            }

            const newData = {
                kode: this.form.kode,
                judul: this.form.judul,
                kategori: this.form.kategori,
                upbjj: this.form.upbjj,
                lokasiRak: this.form.lokasiRak,
                harga: Number(this.form.harga),
                qty: Number(this.form.qty),
                safety: Number(this.form.safety),
                catatanHTML: this.form.catatanHTML
            };

            this.stockData.push(newData);

            this.resetForm();

        },

        editData(index) {

            this.editIndex = index;

            this.form = {
                ...this.stockData[index]
            };

        },

        updateData() {

            if (!this.validateForm()) {
                return;
            }

            this.stockData.splice(
                this.editIndex,
                1,
                {
                    ...this.form,
                    harga: Number(this.form.harga),
                    qty: Number(this.form.qty),
                    safety: Number(this.form.safety)
                }
            );

            this.editIndex = null;

            this.resetForm();

        },

        openDeleteModal(index) {

            this.deleteIndex = index;

            this.showDeleteModal = true;

        },

        deleteData() {

            this.stockData.splice(
                this.deleteIndex,
                1
            );

            this.showDeleteModal = false;

            this.deleteIndex = null;

        },

        resetForm() {

            this.form = {

                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: '',
                qty: '',
                safety: '',
                catatanHTML: ''

            };

        }

    },

    template: `
    <div>

        <div class="card shadow-sm mb-4">

            <div class="card-header bg-primary text-white">
                Form Bahan Ajar
            </div>

            <div class="card-body">

                <div class="row">

                    <div class="col-md-3 mb-3">
                        <input
                            class="form-control"
                            placeholder="Kode MK"
                            v-model="form.kode"
                            @keyup.enter="editIndex===null ? saveData() : updateData()">
                    </div>

                    <div class="col-md-3 mb-3">
                        <input
                            class="form-control"
                            placeholder="Judul"
                            v-model="form.judul"
                            @keyup.enter="editIndex===null ? saveData() : updateData()">
                    </div>

                    <div class="col-md-3 mb-3">
                        <select
                            class="form-select"
                            v-model="form.kategori">

                            <option value="">
                                Pilih Kategori
                            </option>

                            <option
                                v-for="kategori in kategoriList"
                                :key="kategori">
:value="kategori">
                                {{ kategori }}

                            </option>

                        </select>
                    </div>

                    <div class="col-md-3 mb-3">
                        <select
                            class="form-select"
                            v-model="form.upbjj">

                            <option value="">
                                Pilih UPBJJ
                            </option>

                            <option
                                v-for="upbjj in upbjjList"
                                :key="upbjj">
:value="upbjj">
                                {{ upbjj }}

                            </option>

                        </select>
                    </div>

                </div>                <div class="row">

                    <div class="col-md-3 mb-3">
                        <input
                            type="number"
                            class="form-control"
                            placeholder="Harga"
                            v-model="form.harga">
                    </div>

                    <div class="col-md-2 mb-3">
                        <input
                            type="number"
                            class="form-control"
                            placeholder="Qty"
                            v-model="form.qty">
                    </div>

                    <div class="col-md-2 mb-3">
                        <input
                            type="number"
                            class="form-control"
                            placeholder="Safety"
                            v-model="form.safety">
                    </div>

                    <div class="col-md-2 mb-3">
                        <input
                            class="form-control"
                            placeholder="Lokasi Rak"
                            v-model="form.lokasiRak">
                    </div>

                    <div class="col-md-3 mb-3">
                        <input
                            class="form-control"
                            placeholder="Catatan HTML"
                            v-model="form.catatanHTML">
                    </div>

                </div>

                <div class="text-end">

                    <button
                        v-if="editIndex===null"
                        class="btn btn-success"
                        @click="saveData">

                        Tambah Data

                    </button>

                    <button
                        v-else
                        class="btn btn-warning"
                        @click="updateData">

                        Update Data

                    </button>

                </div>

            </div>

        </div>

        <div class="filter-box">

            <div class="row">

                <div class="col-md-3">

                    <label>UPBJJ</label>

                    <select
                        class="form-select"
                        v-model="selectedUpbjj">

                        <option value="">
                            Semua
                        </option>

                        <option
                            v-for="item in upbjjList"
                            :key="item">

                            {{ item }}

                        </option>

                    </select>

                </div>

                <div class="col-md-3">

                    <label>Kategori</label>

                    <select
                        class="form-select"
                        v-model="selectedKategori"
                        :disabled="!selectedUpbjj">

                        <option value="">
                            Semua
                        </option>

                        <option
                            v-for="item in kategoriFiltered"
                            :key="item">
:value="item">
                            {{ item }}

                        </option>
                    </select>

                </div>

                <div class="col-md-3">

                    <label>Sort</label>

                    <select
                        class="form-select"
                        v-model="sortBy">

                        <option value="">
                            Tidak Ada
                        </option>

                        <option value="judul">
                            Judul
                        </option>

                        <option value="harga">
                            Harga
                        </option>

                        <option value="stok">
                            Stok
                        </option>

                    </select>

                </div>

                <div class="col-md-3">

                    <label>&nbsp;</label>

                    <div>

                        <input
                            type="checkbox"
                            v-model="showReorderOnly">

                        Hanya Stok Menipis

                    </div>

                    <button
                        class="btn btn-secondary btn-sm mt-2"
                        @click="resetFilter">

                        Reset Filter

                    </button>

                </div>

            </div>

        </div>

        <div
            v-if="filteredStock.length===0"
            class="empty-data">

            Tidak ada data ditemukan

        </div>

        <div
            v-else
            class="table-responsive">

            <table class="table table-bordered table-hover">

                <thead>

                    <tr>

                        <th>Kode</th>
                        <th>Judul</th>
                        <th>Kategori</th>
                        <th>UPBJJ</th>
                        <th>Lokasi</th>
                        <th>Harga</th>
                        <th>Qty</th>
                        <th>Safety</th>
                        <th>Status</th>
                        <th>Aksi</th>

                    </tr>

                </thead>

                <tbody>

                    <tr
                        v-for="(item,index) in filteredStock"
                        :key="index">

                        <td>{{ item.kode }}</td>

                        <td>{{ item.judul }}</td>

                        <td>{{ item.kategori }}</td>

                        <td>{{ item.upbjj }}</td>

                        <td>{{ item.lokasiRak }}</td>

                        <td>
                            {{ formatRupiah(item.harga) }}
                        </td>

                        <td>
                            {{ item.qty }} buah
                        </td>

                        <td>
                            {{ item.safety }} buah
                        </td>

                        <td>

                            <div
                                class="tooltip-note"
                                :data-note="item.catatanHTML">

                                <status-badge
                                    :qty="item.qty"
                                    :safety="item.safety">
                                </status-badge>

                            </div>

                        </td>

                        <td>

                            <button
                                class="btn btn-warning btn-sm btn-action"
                                @click="editData(index)">

                                Edit

                            </button>

                            <button
                                class="btn btn-danger btn-sm"
                                @click="openDeleteModal(index)">

                                Delete

                            </button>

                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

        <app-modal
            :show="showDeleteModal"
            title="Konfirmasi Hapus Data"
            @close="showDeleteModal=false"
            @confirm="deleteData">

            <p>
                Apakah Anda yakin ingin menghapus data bahan ajar ini?
            </p>

        </app-modal>

    </div>
    `

});