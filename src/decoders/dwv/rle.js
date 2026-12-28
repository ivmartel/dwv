/**
 * RLE (Run-length encoding) decoder class.
 */
export class RleDecoder {

  /**
   * Decode a RLE buffer.
   * Ref: {@link https://dicom.nema.org/medical/dicom/2024a/output/chtml/part05/sect_G.3.html}.
   *
   * @param {Array} buffer The buffer to decode.
   * @param {number} bitsAllocated The bits allocated per element in the buffer.
   * @param {boolean} isSigned Is the data signed.
   * @param {number} sliceSize The size of a slice
   *  (number of rows per number of columns).
   * @param {number} samplesPerPixel The number of samples
   *  per pixel (3 for RGB).
   * @param {number} planarConfiguration The planar configuration.
   * @returns {Array} The decoded buffer as a typed array.
   */
  decode(
    buffer,
    bitsAllocated,
    isSigned,
    sliceSize,
    samplesPerPixel,
    planarConfiguration) {

    // bytes per element
    const bpe = bitsAllocated / 8;

    // input
    const inputDataView = new DataView(buffer.buffer, buffer.byteOffset);
    const inputArray = new Int8Array(buffer.buffer, buffer.byteOffset);
    // output
    const outputBuffer = new ArrayBuffer(sliceSize * samplesPerPixel * bpe);
    const outputArray = new Int8Array(outputBuffer);

    // first value of the RLE header is the number of segments
    const numberOfSegments = inputDataView.getInt32(0, true);

    // colour-by-pixel output: the samples of a pixel are next to each other
    const isInterleaved = samplesPerPixel !== 1 && planarConfiguration === 0;
    // index increment in output array
    const outputIndexIncrement = isInterleaved ? samplesPerPixel * bpe : bpe;
    // index increment between the first values of two samples
    const sampleIndexIncrement = isInterleaved ? bpe : sliceSize * bpe;

    // loop on segments
    let outputIndex;
    let inputIndex;
    for (let segment = 0; segment < numberOfSegments; ++segment) {
      // one segment per byte of each sample, most significant byte first:
      // start from the segment number since the previous segment can
      // end with a padding byte
      const sample = Math.floor(segment / bpe);
      outputIndex = sample * sampleIndexIncrement +
        bpe - 1 - segment % bpe;

      // RLE header: list of segment sizes
      const segmentStartIndex =
        inputDataView.getInt32((segment + 1) * 4, true);
      let nextSegmentStartIndex =
        inputDataView.getInt32((segment + 2) * 4, true);
      if (segment === numberOfSegments - 1 || nextSegmentStartIndex === 0) {
        nextSegmentStartIndex = buffer.length;
      }
      // decode segment
      inputIndex = segmentStartIndex;
      let count;
      while (inputIndex < nextSegmentStartIndex) {
        // get the count value
        count = inputArray[inputIndex];
        ++inputIndex;
        // store according to count
        if (count >= 0 && count <= 127) {
          // output the next count+1 bytes literally
          for (let i = 0; i < count + 1; ++i) {
            // store
            outputArray[outputIndex] = inputArray[inputIndex];
            // increment indexes
            ++inputIndex;
            outputIndex += outputIndexIncrement;
          }
        } else if (count <= -1 && count >= -127) {
          // output the next byte -count+1 times
          const value = inputArray[inputIndex];
          ++inputIndex;
          for (let j = 0; j < -count + 1; ++j) {
            // store
            outputArray[outputIndex] = value;
            // increment index
            outputIndex += outputIndexIncrement;
          }
        }
      }
    }

    let decodedBuffer = null;
    if (bitsAllocated === 8) {
      if (isSigned) {
        decodedBuffer = new Int8Array(outputBuffer);
      } else {
        decodedBuffer = new Uint8Array(outputBuffer);
      }
    } else if (bitsAllocated === 16) {
      if (isSigned) {
        decodedBuffer = new Int16Array(outputBuffer);
      } else {
        decodedBuffer = new Uint16Array(outputBuffer);
      }
    }

    return decodedBuffer;
  };

}
