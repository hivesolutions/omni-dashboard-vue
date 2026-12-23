import hive from "eslint-config-hive/vue";

export default [
    {
        ignores: ["dist/**"]
    },
    ...hive,
    {
        rules: {
            "no-unused-vars": [
                "error",
                {
                    args: "none",
                    vars: "all",
                    caughtErrors: "none",
                    ignoreRestSiblings: true
                }
            ],
            "vue/block-order": "off",
            "vue/component-definition-name-casing": "off",
            "vue/multi-word-component-names": "off"
        }
    }
];
