import { useState } from 'react';
import AllContracts from '../../../../ContractsForms/ui/AllContracts/AllContracts';
import PerformerContractForm from '../../../../Modal/PerformerData/ContractForm';
import PerformerTransportAnnexForm from '../../../../Modal/PerformerData/PerformerTransportAnnexForm';
import Button from '../../../../UI/Buttons/Button';

import { DownloadFile } from '@common/ui';

const ContractsSection = () => {
  const [isVisibleContractForm, setIsVisibleContractForm] = useState(false);
  const [isTransportAnnexFormVisible, setIsTransportAnnexFormVisible] =
    useState(false);
  const [hasPerformerMainContract, setHasPerformerMainContract] =
    useState(false);
  const [isContractConfirmedByAdmin, setIsContractConfirmedByAdmin] =
    useState(false);

  const onClick = () => {
    setIsVisibleContractForm(true);
  };

  const openTransportAnnex = () => {
    setIsTransportAnnexFormVisible(true);
  };

  return (
    <div className="w-full py-4 animate-fadein">
      <h2 className="boldText textGradient mb-6">Договор офферта</h2>
      <DownloadFile
        label="образец договора"
        href="/assets/docs/договор_физ_лицо.docx"
      />
      <>
        {!isVisibleContractForm && (
          <>
            {hasPerformerMainContract ? (
              <p className="text my-6 last:mb-0">
                Вы можете отредактировать основной контракт
              </p>
            ) : (
              <p className="text my-6 last:mb-0">
                Чтобы работать c сайтом, вам нужно заключить &quot;Основной
                договор&quot;
              </p>
            )}

            <Button
              style="FANCY"
              type="button"
              title={
                hasPerformerMainContract
                  ? 'Редактировать договор'
                  : 'Oформить договор'
              }
              disabled={false}
              onClick={onClick}
              className="mb-12 mr-4"
            />
          </>
        )}
        {hasPerformerMainContract &&
          !isVisibleContractForm &&
          !isTransportAnnexFormVisible && (
            <Button
              type="button"
              title='Заключить доп. соглашение "Транспорт"'
              onClick={openTransportAnnex}
              style="FANCY"
            />
          )}
        {!isTransportAnnexFormVisible && !isVisibleContractForm && (
          <AllContracts
            getStatusMainContract={setHasPerformerMainContract}
            shouldRefetch={
              !isVisibleContractForm && !isTransportAnnexFormVisible
            }
            setIsContractConfirmedByAdmin={setIsContractConfirmedByAdmin}
          />
        )}
      </>

      {isVisibleContractForm && !isTransportAnnexFormVisible && (
        <PerformerContractForm
          setIsVisibleContractForm={setIsVisibleContractForm}
        />
      )}
      {isTransportAnnexFormVisible && !isVisibleContractForm && (
        <PerformerTransportAnnexForm
          setIsTransportAnnexFormVisible={setIsTransportAnnexFormVisible}
        />
      )}
    </div>
  );
};

export default ContractsSection;
