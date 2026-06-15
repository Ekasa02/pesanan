Vue.component('status-badge', {

    props: {

        qty: {
            type: Number,
            required: true
        },

        safety: {
            type: Number,
            required: true
        }

    },

    computed: {

        badgeText() {

            if (this.qty === 0) {
                return '🔴 Kosong';
            }

            if (this.qty < this.safety) {
                return '🟠 Menipis';
            }

            return '🟢 Aman';

        },

        badgeClass() {

            if (this.qty === 0) {
                return 'status-kosong';
            }

            if (this.qty < this.safety) {
                return 'status-menipis';
            }

            return 'status-aman';

        }

    },

    template: `
        <span :class="badgeClass">
            {{ badgeText }}
        </span>
    `

});