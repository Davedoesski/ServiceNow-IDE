import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "26ea4671fd054756b6c844905ed7149d"
                        },
                        "src_server_script_ts": {
                            "table": "sys_module",
                            "id": "8a45da2262ea4330af17be0aae7aba38"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "a0e8e6f0364b4a0fb8ee8e86920386f6"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "e0c44dac199e4e58bda575830c7a47af"
                        }
                    };
                composite: [
                        {
                            "table": "sys_module",
                            "id": "e05602d802514d23a9f787cc5e956f18",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "index.js"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "3d74b2d59b054d18aee3283b66fe12b9",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "cyclonedx/bom.json"
                            }
                        },
                        {
                            "table": "sys_module",
                            "id": "f064d4ff02d44156b7ee54bbe4c0f96a",
                            "key": {
                                "module": "lodash.snakecase@4.1.1",
                                "file": "package.json"
                            }
                        }
                    ];
            }
        }
    }
}
