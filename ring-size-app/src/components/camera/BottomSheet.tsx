import GorhomBottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { ReactNode, useCallback, useEffect, useMemo, useRef } from "react";

type BottomSheetProps = {
  index: number;
  snapPoints: (string | number)[];
  onClose: () => void;
  children: ReactNode;
};

export default function BottomSheet({
  index,
  snapPoints,
  onClose,
  children,
}: BottomSheetProps) {
  const sheetRef = useRef<GorhomBottomSheet>(null);

  const memoSnapPoints = useMemo(() => snapPoints, [snapPoints]);

  useEffect(() => {
    if (!sheetRef.current) {
      return;
    }

    if (index >= 0) {
      sheetRef.current.snapToIndex(index);
    } else {
      sheetRef.current.close();
    }
  }, [index]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <GorhomBottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={memoSnapPoints}
      enablePanDownToClose
      animateOnMount={false}
      onClose={onClose}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={styles.handle}
      backgroundStyle={styles.background}
    >
      <BottomSheetView style={styles.content}>{children}</BottomSheetView>
    </GorhomBottomSheet>
  );
}

const styles = {
  background: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: "white",
  },

  handle: {
    backgroundColor: "#CFCFCF",
    width: 48,
    height: 5,
  },

  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingBottom: 20,
  },
};
