module.exports = {
	preset: "ts-jest",
	testEnvironment: "jsdom",
	moduleNameMapper: {
		"^@components/(.*)$": "<rootDir>/app/components/$1",
		"^@translations/(.*)$": "<rootDir>/app/translations/$1",
		"^@configs/(.*)$": "<rootDir>/app/configs/$1",
		"^@app/(.*)$": "<rootDir>/app/$1",
	},
	globals: {
		"ts-jest": {
			"tsconfig": "tsconfig.json",
		},
	},
};
