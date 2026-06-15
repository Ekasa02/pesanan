Vue.component('app-modal', {

    props: {

        show: {
            type: Boolean,
            default: false
        },

        title: {
            type: String,
            default: 'Konfirmasi'
        }

    },

    methods: {

        closeModal() {
            this.$emit('close');
        },

        confirmAction() {
            this.$emit('confirm');
        }

    },

    template: `
    <div v-if="show">

        <div class="modal-backdrop-custom">

            <div class="custom-modal">

                <h4 class="mb-3">
                    {{ title }}
                </h4>

                <div class="modal-body-content">
                    <slot></slot>
                </div>

                <div class="text-end mt-4">

                    <button
                        class="btn btn-secondary me-2"
                        @click="closeModal">

                        Batal

                    </button>

                    <button
                        class="btn btn-danger"
                        @click="confirmAction">

                        Ya, Hapus

                    </button>

                </div>

            </div>

        </div>

    </div>
    `
});