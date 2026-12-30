import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RequestDialog } from "@/components/landing/request-dialog";

function renderDialog(initialArea: "inventario" | "" = "inventario") {
  return render(
    <RequestDialog open onOpenChange={() => {}} initialMode="online" initialArea={initialArea} />,
  );
}

describe("Solicitação demonstrativa", () => {
  it("mantém a modalidade e o tema recebidos pela abertura", () => {
    renderDialog();

    expect(screen.getByRole("button", { name: "Atendimento on-line" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("combobox", { name: "Área de interesse" })).toHaveTextContent(
      "Inventário",
    );
  });

  it("mostra a confirmação visual sem enviar dados", () => {
    renderDialog();
    fireEvent.change(screen.getByLabelText("Nome", { exact: true }), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("E-mail ou WhatsApp", { exact: true }), {
      target: { value: "ana@exemplo.com" },
    });
    fireEvent.submit(screen.getByTestId("request-form"));

    expect(
      screen.getByRole("heading", {
        name: "Solicitação registrada nesta demonstração",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Nenhum dado foi enviado ou armazenado/)).toBeInTheDocument();
  });

  it("pede uma área de interesse antes de confirmar", () => {
    renderDialog("");
    fireEvent.submit(screen.getByTestId("request-form"));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Selecione uma área de interesse para continuar.",
    );
    expect(
      screen.queryByRole("heading", { name: "Solicitação registrada nesta demonstração" }),
    ).not.toBeInTheDocument();
  });
});
