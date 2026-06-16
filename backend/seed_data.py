import sqlite3

def seed_laws():
    conn = sqlite3.connect('ostomia.db')
    cursor = conn.cursor()

    laws = [
        (
            "Reconhecimento como Pessoa com Deficiência (PCD)",
            "O Decreto nº 5.296/2004 reconhece expressamente a ostomia como uma deficiência física. Isso garante à pessoa ostomizada todos os direitos inerentes às pessoas com deficiência, como cotas em concursos públicos, empresas e isenções de impostos.",
            "Federal",
            "http://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/decreto/d5296.htm"
        ),
        (
            "Fornecimento Gratuito de Bolsas pelo SUS",
            "A Portaria nº 400/2009 do Ministério da Saúde estabelece as Diretrizes Nacionais de Atenção à Saúde das Pessoas Ostomizadas no SUS, garantindo o fornecimento de equipamentos coletores (bolsas) e adjuvantes de proteção e segurança.",
            "Federal",
            "https://bvsms.saude.gov.br/bvs/saudelegis/sas/2009/prt0400_16_11_2009.html"
        ),
        (
            "Isenção de IPI e ICMS na Compra de Veículos",
            "Pessoas ostomizadas, por serem consideradas pessoas com deficiência física, têm direito à isenção do Imposto sobre Produtos Industrializados (IPI) e do Imposto sobre Circulação de Mercadorias e Serviços (ICMS) na compra de veículos novos.",
            "Federal",
            "http://www.planalto.gov.br/ccivil_03/leis/l8989.htm"
        ),
        (
            "Passe Livre Interestadual",
            "A Lei nº 8.899/1994 concede passe livre no sistema de transporte coletivo interestadual às pessoas com deficiência, comprovadamente carentes. O paciente ostomizado se enquadra mediante comprovação de renda.",
            "Federal",
            "http://www.planalto.gov.br/ccivil_03/leis/l8899.htm"
        ),
        (
            "Símbolo Nacional da Pessoa Ostomizada",
            "A Lei nº 11.495/2007 institui o Símbolo Nacional de Pessoa Ostomizada. Este símbolo deve ser fixado em locais que possibilitem acesso, circulação e utilização por pessoas ostomizadas, especialmente em banheiros públicos para indicar que são adaptados.",
            "Federal",
            "http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11495.htm"
        )
    ]

    for law in laws:
        cursor.execute(
            "INSERT INTO laws (title, description, category, official_link) VALUES (?, ?, ?, ?)",
            law
        )

    instructions = [
        (
            "Retirada de Bolsas no Posto Central",
            "1. Agende uma consulta de avaliação com a enfermeira estomaterapeuta na Secretaria de Saúde.\n2. No dia, apresente a documentação exigida na recepção.\n3. Após a avaliação e cadastro no sistema do Estado, você será informado sobre as datas mensais de retirada dos insumos.",
            "Cartão SUS de Campo Bom, RG, CPF, Comprovante de Residência, e Laudo Médico atestando a ostomia com o CID.",
            "Campo Bom"
        ),
        (
            "Credencial de Estacionamento PCD",
            "1. Baixe o formulário de requerimento no site da Prefeitura de Campo Bom.\n2. Leve o formulário para o seu médico preencher e assinar.\n3. Entregue a documentação no setor de Protocolo da Prefeitura.\n4. A credencial tem validade em todo o território nacional.",
            "Formulário preenchido, Laudo Médico com CID, CNH (se for o condutor), RG, CPF e Comprovante de Residência.",
            "Campo Bom"
        )
    ]

    for inst in instructions:
        cursor.execute(
            "INSERT INTO instructions (title, steps, required_documents, city) VALUES (?, ?, ?, ?)",
            inst
        )

    conn.commit()
    conn.close()
    print("Banco de dados populado com sucesso!")

if __name__ == "__main__":
    seed_laws()
