import { describe, expect, it } from "vitest";
import { oferta } from "../data/oferta";
import { formatearEntero, numeroEnTexto, retrasoEscalonado, salidaCubica, salidaExponencial, valorDeConteo, firmaDelCruce } from "./movimiento";

describe("salidaExponencial", () => {
  it("va de 0 a 1 y no baja nunca", () => {
    expect(salidaExponencial(0)).toBe(0);
    expect(salidaExponencial(1)).toBe(1);
    let anterior = 0;
    for (let t = 0; t <= 1; t += 0.05) {
      const v = salidaExponencial(t);
      expect(v).toBeGreaterThanOrEqual(anterior);
      anterior = v;
    }
  });

  it("recorre más de la mitad en el primer cuarto del tiempo", () => {
    expect(salidaExponencial(0.25)).toBeGreaterThan(0.5);
  });

  it("acota lo que se sale de rango", () => {
    expect(salidaExponencial(-3)).toBe(0);
    expect(salidaExponencial(7)).toBe(1);
  });
});

describe("salidaCubica", () => {
  it("va de 0 a 1 y es más pareja que la exponencial", () => {
    expect(salidaCubica(0)).toBe(0);
    expect(salidaCubica(1)).toBe(1);
    expect(salidaCubica(0.25)).toBeLessThan(salidaExponencial(0.25));
    expect(salidaCubica(-1)).toBe(0);
    expect(salidaCubica(2)).toBe(1);
  });
});

describe("retrasoEscalonado", () => {
  it("el primero no espera y cada hijo suma un paso", () => {
    expect(retrasoEscalonado(0)).toBe(0);
    expect(retrasoEscalonado(1, 80)).toBe(80);
    expect(retrasoEscalonado(3, 80)).toBe(240);
  });

  it("nunca pasa del tope", () => {
    expect(retrasoEscalonado(50, 80, 400)).toBe(400);
    expect(retrasoEscalonado(50)).toBe(420);
  });

  it("tolera índices raros", () => {
    expect(retrasoEscalonado(-2)).toBe(0);
    expect(retrasoEscalonado(Number.NaN)).toBe(0);
  });
});

describe("numeroEnTexto", () => {
  it("lee el precio publicado de la oferta", () => {
    const n = numeroEnTexto(oferta.piloto.desde);
    expect(n).not.toBeNull();
    expect(n?.valor).toBeGreaterThan(0);
    // Al volver a armarlo queda el mismo texto que se muestra.
    expect(`${n?.antes}${formatearEntero(n?.valor ?? 0)}${n?.despues}`).toBe(oferta.piloto.desde);
  });

  it("lee el soporte con su período", () => {
    const n = numeroEnTexto(`${oferta.soporte.desde} ${oferta.soporte.periodo}`);
    expect(n?.antes).toBe("USD ");
    expect(n?.valor).toBe(80);
    expect(n?.despues).toBe(` ${oferta.soporte.periodo}`);
  });

  it("toma el punto como separador de miles", () => {
    expect(numeroEnTexto("USD 1.200")).toEqual({ antes: "USD ", valor: 1200, despues: "" });
    expect(numeroEnTexto("$ 9.850 cada una")).toEqual({ antes: "$ ", valor: 9850, despues: " cada una" });
  });

  it("devuelve null si no hay un entero", () => {
    expect(numeroEnTexto("Se cotiza después del diagnóstico")).toBeNull();
    expect(numeroEnTexto("")).toBeNull();
  });
});

describe("formatearEntero", () => {
  it("agrupa de a tres con puntos", () => {
    expect(formatearEntero(0)).toBe("0");
    expect(formatearEntero(400)).toBe("400");
    expect(formatearEntero(1200)).toBe("1.200");
    expect(formatearEntero(1234567)).toBe("1.234.567");
  });
});

describe("valorDeConteo", () => {
  it("empieza en 0 y termina justo en el valor final", () => {
    expect(valorDeConteo(400, 0)).toBe(0);
    expect(valorDeConteo(400, 1)).toBe(400);
  });

  it("es creciente y entero", () => {
    let anterior = -1;
    for (let p = 0; p <= 1; p += 0.1) {
      const v = valorDeConteo(400, p);
      expect(Number.isInteger(v)).toBe(true);
      expect(v).toBeGreaterThanOrEqual(anterior);
      anterior = v;
    }
  });
});

describe("firmaDelCruce", () => {
  const sistemas = "/servicios/sistemas-a-medida";

  it("al entrar a un servicio, viaja la suya, venga de donde venga", () => {
    expect(firmaDelCruce("/", sistemas, false)).toBe("sistemas-a-medida");
    expect(firmaDelCruce("/servicios", `${sistemas}/`, false)).toBe("sistemas-a-medida");
    expect(firmaDelCruce("/servicios/consultas-por-whatsapp", sistemas, false)).toBe("sistemas-a-medida");
  });

  it("al volver al índice o con atrás, viaja la de la página que se deja", () => {
    expect(firmaDelCruce(sistemas, "/servicios/", false)).toBe("sistemas-a-medida");
    expect(firmaDelCruce(sistemas, "/", true)).toBe("sistemas-a-medida");
  });

  it("entre páginas sin servicio, o yendo a la home desde un link, no viaja ninguna", () => {
    expect(firmaDelCruce("/", "/servicios", false)).toBeNull();
    expect(firmaDelCruce("/servicios", "/", true)).toBeNull();
    expect(firmaDelCruce(sistemas, "/", false)).toBeNull();
  });
});
