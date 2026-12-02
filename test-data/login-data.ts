export const loginData=[     //array of objects
    {
        testcaseName: "Correct username and password",
        userName:"standard_user",
        password: "secret_sauce",
        shouldLogin: true,
        expectederror: "",
        expectedURL: 'https://www.saucedemo.com/inventory.html'

    },
    {
        testcaseName: "Invalid username",
        userName: "Madhan",
        password: "secret_sauce",
        shouldLogin: false,
        expectederror: /Username and password do not match/,
        expectedURL: /saucedemo/

    },
    {
        testcaseName: "Empty username",
        userName: "",
        password: "secret_sauce",
        shouldLogin: false,
        expectederror: /Username is required/,
        expectedURL: /saucedemo/
    }

]

