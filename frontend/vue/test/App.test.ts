import { mount } from "@vue/test-utils";
import App from "../src/App.vue";
import { AccountGatewayFake, AccountGatewayHttp } from "../src/infra/gateway/AccountGateway";

function sleep (time: number) {
    return new Promise(resolve => setTimeout(resolve, time));
}

test("Deve realizar o fluxo de signup", async () => {
    const wrapper = mount(App, {
        global: {
            provide: {
                accountGateway: new AccountGatewayFake()
            }
        }
    });
    expect(wrapper.get(".span-step").text()).toBe("1");
    expect(wrapper.get(".span-progress").text()).toBe("0");
    expect(wrapper.find(".input-name").exists()).toBe(true);
    expect(wrapper.find(".input-email").exists()).toBe(true);
    expect(wrapper.find(".input-document").exists()).toBe(true);
    expect(wrapper.find(".input-password").exists()).toBe(false);
    expect(wrapper.find(".input-confirm-password").exists()).toBe(false);
    expect(wrapper.find(".button-next").exists()).toBe(true);
    expect(wrapper.find(".button-previous").exists()).toBe(false);
    expect(wrapper.find(".button-confirm").exists()).toBe(false);
    await wrapper.get(".input-name").setValue("John Doe");
    expect(wrapper.get(".span-progress").text()).toBe("25");
    await wrapper.get(".input-email").setValue("john.doe@gmail.com");
    expect(wrapper.get(".span-progress").text()).toBe("50");
    await wrapper.get(".input-document").setValue("97456321558");
    expect(wrapper.get(".span-progress").text()).toBe("75");
    await wrapper.get(".button-next").trigger("click");
    expect(wrapper.get(".span-step").text()).toBe("2");
    expect(wrapper.find(".input-name").exists()).toBe(false);
    expect(wrapper.find(".input-email").exists()).toBe(false);
    expect(wrapper.find(".input-document").exists()).toBe(false);
    expect(wrapper.find(".input-password").exists()).toBe(true);
    expect(wrapper.find(".input-confirm-password").exists()).toBe(true);
    expect(wrapper.find(".button-next").exists()).toBe(false);
    expect(wrapper.find(".button-previous").exists()).toBe(true);
    expect(wrapper.find(".button-confirm").exists()).toBe(true);
    await wrapper.get(".input-password").setValue("asdQWE123");
    expect(wrapper.get(".span-progress").text()).toBe("75");
    await wrapper.get(".input-confirm-password").setValue("asdQWE");
    expect(wrapper.get(".span-progress").text()).toBe("75");
    await wrapper.get(".input-confirm-password").setValue("asdQWE123");
    expect(wrapper.get(".span-progress").text()).toBe("100");
    await wrapper.get(".button-previous").trigger("click");
    expect(wrapper.get(".span-step").text()).toBe("1");
});

test("Deve validar as mensagens de erro", async () => {
    const wrapper = mount(App, {
        global: {
            provide: {
                accountGateway: new AccountGatewayFake()
            }
        }
    });
    await wrapper.get(".button-next").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Please type the name");
    await wrapper.get(".input-name").setValue("John Doe");
    await wrapper.get(".button-next").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Please type the email");
    await wrapper.get(".input-email").setValue("john.doe@gmail.com");
    await wrapper.get(".button-next").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Please type the document");
    await wrapper.get(".input-document").setValue("97456321558");
    await wrapper.get(".button-next").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("");
    await wrapper.get(".button-confirm").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Please type the password");
    await wrapper.get(".input-password").setValue("asdQWE123");
    await wrapper.get(".button-confirm").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Please confirm the password");
    await wrapper.get(".input-confirm-password").setValue("asdQWE");
    await wrapper.get(".button-confirm").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("Password and confirm password mismatch");
    await wrapper.get(".input-confirm-password").setValue("asdQWE123");
    await wrapper.get(".button-confirm").trigger("click");
    expect(wrapper.get(".span-error").text()).toBe("");

});

test("Deve chamar o signup do backend", async () => {
    const wrapper = mount(App, {
        global: {
            provide: {
                accountGateway: new AccountGatewayFake()
            }
        }
    });
    await wrapper.get(".input-name").setValue("John Doe");
    await wrapper.get(".input-email").setValue("john.doe@gmail.com");
    await wrapper.get(".input-document").setValue("97456321558");
    await wrapper.get(".button-next").trigger("click");
    await wrapper.get(".input-password").setValue("asdQWE123");
    await wrapper.get(".input-confirm-password").setValue("asdQWE123");
    await wrapper.get(".button-confirm").trigger("click");
    await sleep(200);
    expect(wrapper.get(".span-account-id").text()).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
});
