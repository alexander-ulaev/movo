import { useCallback, useState } from "react";

import styled from "@emotion/styled";
import { MenuList } from "@mui/material";

import {
  MenuItemCancel,
  MenuItemSave,
  MenuItemTextField,
} from "@/entities/menu-items";
import { Map } from "@/features/map";
import { GpxLayer } from "@/features/map-layers/gpx-layer";
import { MenuItemUploadGpx } from "@/features/menu-item-upload-gpx";
import { saveFileToOPFS } from "@/shared/utils";

const CreatePanel = styled.div`
  width: 100%;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 56px;
  overflow-y: auto;
  max-height: 40vh;
`;

export const Create = () => {
  const [gpx, setGpx] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const onChangeGpx = useCallback((gpx: string, fileName: string) => {
    setGpx(gpx);
    setFileName(fileName);
  }, []);

  const onCancel = useCallback(() => {
    setGpx(null);
  }, []);

  const onSave = useCallback(() => {
    if (gpx && fileName) {
      saveFileToOPFS(fileName, gpx);
    }
  }, [gpx]);

  const onNameChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFileName(event.target.value);
    },
    []
  );

  return (
    <>
      <Map>{gpx && <GpxLayer gpx={gpx} />}</Map>
      <CreatePanel>
        <MenuList sx={{ p: 2 }}>
          {!gpx && <MenuItemUploadGpx onChangeGpx={onChangeGpx} />}
          {gpx && (
            <MenuItemTextField
              value={fileName}
              onChange={onNameChange}
              label="Имя маршрута"
            />
          )}
          {gpx && <MenuItemSave onClick={onSave} />}
          {gpx && <MenuItemCancel onClick={onCancel} />}
        </MenuList>
      </CreatePanel>
    </>
  );
};
